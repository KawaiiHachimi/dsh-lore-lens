import { useMemo, useEffect, useRef, useState } from 'react';
import type { ThreadView, MailGetResult } from '../../shared/types.js';
import { formatDateTime } from '../i18n.js';
import { getMail } from '../api.js';
import type { InspectReview } from './review-links.js';
import { TranslatedReply } from './translation.js';
import { translatePassages, type TranslationOptions } from './translate-passages.js';
import { DisclosureAction, Icon, Tool, Reveal, message } from './ui.js';

interface Props extends TranslationOptions {
  inspect: InspectReview;
  visible: boolean;
  thread?: ThreadView;
  id: string;
  locale: 'zh' | 'en';
  busy: boolean;
  error: string;
  load: () => void;
  open: (id: string) => void;
  autoTranslate?: boolean;
}
function InlineReply({ id, ...options }: TranslationOptions & { id: string; translated: boolean; visible: boolean; inspect: InspectReview }) {
  const { t } = options;
  const [data, setData] = useState<MailGetResult>(),
    [error, setError] = useState(''),
    [retry, setRetry] = useState(0);
  useEffect(() => {
    const c = new AbortController();
    setError('');
    getMail({ id, fetch: true }, c.signal)
      .then((r) => {
        if (!c.signal.aborted) {
          setData(r);
          setError(r.error || '');
        }
      })
      .catch((e) => {
        if (!c.signal.aborted) setError(message(e, t));
      });
    return () => c.abort();
  }, [id, retry]);
  return data?.mail ? (
    <TranslatedReply mail={data.mail} images={false} {...options} />
  ) : error ? (
    <p role="alert">
      {error}
      <button onClick={() => setRetry((n) => n + 1)}>{t('重试', 'Retry')}</button>
    </p>
  ) : (
    <small>{t('正在读取…', 'Loading…')}</small>
  );
}
export function Discussion({ thread, id, locale, language, budget, visible: active, inspect, t, busy, error, load, open, autoTranslate }: Props) {
  const [translated, setTranslated] = useState(false);
  useEffect(() => {
    if (autoTranslate) {
      setTranslationError('');
      setTranslated(true);
    }
  }, [autoTranslate, id]);
  const [answers, setAnswers] = useState(() => new Map<string, string>());
  const [translationError, setTranslationError] = useState('');
  const [folded, setFolded] = useState<Set<string>>(new Set());
  const [expanded, setExpanded] = useState<string>();
  const refs = useRef(new Map<string, HTMLElement>());
  const rows = useMemo(() => {
    const nodes = thread?.flat ?? [];
    const byId = new Map(nodes.map((n) => [n.id, n]));
    const depth = new Map<string, number>(),
      hidden = new Set<string>();
    return nodes.map((n) => {
      const parent = n.parentId ? byId.get(n.parentId) : undefined;
      if (parent && (folded.has(parent.id) || hidden.has(parent.id))) {
        hidden.add(n.id);
      }
      const level = parent ? (depth.get(parent.id) ?? 0) + 1 : 0;
      depth.set(n.id, level);
      return { node: n, parent, level, visible: !hidden.has(n.id) };
    });
  }, [thread, folded]);
  const missing = useMemo(() => {
    const texts = rows
      .filter(({ node, visible }) => visible && node.id !== expanded)
      .map(({ node }) => node.excerpt || node.summary.baseSubject)
      .filter((text) => text && !answers.has(text));
    return [...new Set(texts)];
  }, [rows, expanded, answers]);
  useEffect(() => {
    if (!active || !translated || translationError || !missing.length) return;
    const abort = new AbortController();
    async function nextBatch() {
      for await (const { values } of translatePassages(missing, id, { language, budget, t }, abort.signal)) {
        if (abort.signal.aborted) return;
        setAnswers((old) => {
          const next = new Map(old);
          values.forEach((value, i) => next.set(missing[i], value));
          return next;
        });
        return;
      }
    }
    nextBatch().catch((e) => { if (!abort.signal.aborted) setTranslationError(message(e, t)); });
    return () => abort.abort();
  }, [active, translated, missing, id, language, budget, t, translationError]);
  return (
    <section className="kp-discussion">
      <header className="kp-section-head">
        <h3>
          {t('讨论记录', 'Discussion')}{' '}
          <small>
            {t(
              '已收录 ' + (thread?.count ?? 0) + ' 封，含原信',
              (thread?.count ?? 0) + ' messages including original',
            )}
          </small>
        </h3>
        <span className="kp-flex" />
        {translated && missing.length > 0 && !translationError && <small role="status">{t('正在翻译…', 'Translating…')}</small>}
        <button className="kp-btn" aria-pressed={translated} disabled={!rows.length}
          onClick={() => { setTranslationError(''); setTranslated(!translated); }}>
          <Icon name="translate" size={14} />
          {translated ? t('显示原文', 'Show original') : t('翻译', 'Translate')}
        </button>
        {thread?.source !== 'remote-thread' && (
          <button className="kp-btn" onClick={load} disabled={busy}>
            <Icon name="download" size={13} />
            {busy ? t('读取中…', 'Loading…') : t('补全讨论串', 'Load full thread')}
          </button>
        )}
      </header>
      {translated && translationError && (
        <p className="kp-notice" role="alert">
          {translationError} <button onClick={() => setTranslationError('')}>{t('重试', 'Retry')}</button>
        </p>
      )}
      {error && (
        <p className="kp-notice" role="alert">
          {error}
        </p>
      )}
      {!rows.length && <p className="kp-muted">{t('尚未收录回复。', 'No replies cached.')}</p>}
      {rows.map(({ node, parent, level, visible }) => {
        const excerpt = node.excerpt || node.summary.baseSubject;
        const isOpen = expanded === node.id;
        const parentName = parent && (parent.summary.fromName || parent.summary.fromEmail);
        const sender = node.summary.fromName || node.summary.fromEmail;
        return (
          <Reveal key={node.id} open={visible}>
            <article
              ref={(el) => {
                if (el) refs.current.set(node.id, el);
                else refs.current.delete(node.id);
              }}
              tabIndex={-1}
              className="kp-thread-card"
              data-current={node.id === id}
              style={{ marginInlineStart: Math.min(level, 4) * 10 }}
            >
              <header>
                <strong>{sender}</strong>
                <time>{formatDateTime(node.summary.date, locale)}</time>
                <span className="kp-flex" />
                {node.children.length > 0 && (
                  <Tool
                    icon="right"
                    expanded={!folded.has(node.id)}
                    count={node.children.length}
                    label={
                      folded.has(node.id) ? t('展开回复', 'Show replies') : t('折叠回复', 'Fold replies')
                    }
                    onClick={() =>
                      setFolded((old) => {
                        const next = new Set(old);
                        if (next.has(node.id)) next.delete(node.id);
                        else next.add(node.id);
                        return next;
                      })
                    }
                  />
                )}
                <Tool icon="envelope" label={t('阅读这封信', 'Read message')} onClick={() => open(node.id)} />
              </header>
              <div className="kp-reply-actions">
                {parent && (
                  <button
                    className="kp-parent"
                    title={t('回复 ', 'Reply to ') + parentName}
                    onClick={() => {
                      const el = refs.current.get(parent.id);
                      el?.focus({ preventScroll: true });
                      el?.scrollIntoView({ block: 'nearest' });
                    }}
                  >
                    <Icon name="reply" size={12} />
                    <span>{t('回复 ', 'Reply to ')}{parentName}</span>
                  </button>
                )}
                <DisclosureAction
                  expanded={isOpen}
                  onClick={() => setExpanded(isOpen ? undefined : node.id)}
                >
                  {isOpen ? t('收起正文', 'Collapse message') : t('展开正文', 'Expand message')}
                </DisclosureAction>
              </div>
              {!isOpen && excerpt && (
                <button
                  className="kp-reply-preview"
                  onClick={(e) => {
                    e.currentTarget.closest('article')?.querySelector<HTMLButtonElement>('.kp-disclosure-action')?.focus({ preventScroll: true });
                    setExpanded(node.id);
                  }}
                >
                  {(translated && answers.get(excerpt)) || excerpt}
                </button>
              )}
              <Reveal open={isOpen}>
                <InlineReply inspect={inspect} id={node.id} t={t} language={language} budget={budget}
                  translated={translated} visible={active && visible && isOpen} />
              </Reveal>
            </article>
          </Reveal>
        );
      })}
    </section>
  );
}
