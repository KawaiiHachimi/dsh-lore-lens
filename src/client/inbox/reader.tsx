import type { ReviewTarget } from './review-links.js';
import { Timeline } from './timeline.js';
import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import type { InboxRow, MailGetResult, MailSummary, RawMailResult, ThreadView, DiffMode } from '../../shared/types.js';
import { getMail, copyText, downloadText, rpc } from '../api.js';
import { formatDateTime, type Translate } from '../i18n.js';
import { inboxRow } from '../../shared/inbox.js';
import { letterBlocks } from './letter-blocks.js';
import { LetterAttachments } from './letter.js';
import { readLocal, writeLocal, exportName } from './reading-state.js';
import { defaultFollowUpPrompts } from './follow-up-defaults.js';
import { Versions } from './versions.js';
import { TranslatableLetter } from './translation.js';
import { saveUi } from './use-mailbox.js';
import { Discussion } from './discussion.js';
import { AnalysisView, type ReadingTask } from './analysis-view.js';
import { Changes } from './changes.js';
import { Icon, Tool, MailKind, Reveal, message } from './ui.js';
import { DeveloperTools } from './developer-tools.js';
import type { Mailbox } from './mailbox.js';

type Tab = 'letter' | 'raw' | 'thread' | 'files' | 'versions';
const pendingSourceJumps = new Map<string, { line?: number; quote?: string }>();
interface Props {
  compareFrom?: string;
  openLetter?: boolean;
  active: boolean;
  onReady: (id: string | undefined) => void;
  aiOpen: boolean;
  closeAi: () => void;
  overlay: boolean;
  divider: ReactNode;
  parent?: string;
  back: () => void;
  id: string;
  row: InboxRow;
  box: Mailbox;
  locale: 'zh' | 'en';
  t: Translate;
  select: (id: string, title?: string, seriesRow?: InboxRow) => void;
  selectPart: (mail: MailSummary) => void;
  notify: (text: string) => void;
}
function RawMessage({
  id,
  filename,
  t,
  notify,
}: {
  id: string;
  t: Translate;
  filename: string;

  notify: Props['notify'];
}) {
  const [raw, setRaw] = useState<RawMailResult>();
  const [error, setError] = useState('');
  useEffect(() => {
    const abort = new AbortController();
    rpc<RawMailResult>('raw.get', { id }, abort.signal)
      .then((r) => {
        if (!abort.signal.aborted) setRaw(r);
      })
      .catch((e) => {
        if (!abort.signal.aborted) setError(message(e, t));
      });
    return () => abort.abort();
  }, [id]);
  async function copy(value: string) {
    notify((await copyText(value)) ? t('已复制', 'Copied') : t('复制失败', 'Copy failed'));
  }
  return (
    <section className="kp-document kp-raw-view" aria-label={t('原始邮件', 'Raw message')}>
      <div className="kp-tools kp-raw-tools" role="group" aria-label={t('原信操作', 'Message actions')}>
        <button
          aria-label={t('复制邮件 ID', 'Copy Message-ID')}
          onClick={() => copy(id)}
        >
          <Icon name="hash" size={14} />
          <span>{t('复制 ID', 'Copy ID')}</span>
        </button>
        <button
          aria-label={t('复制 Lore 链接', 'Copy Lore link')}
          onClick={() => copy('https://lore.kernel.org/all/' + encodeURIComponent(id) + '/')}
        >
          <Icon name="link" size={14} />
          <span>{t('复制链接', 'Copy link')}</span>
        </button>
        <button
          aria-label={t('复制原信', 'Copy original')}
          disabled={!raw?.available}
          onClick={() => raw && copy(raw.raw)}
        >
          <Icon name="copy" size={14} />
          <span>{t('复制原信', 'Copy original')}</span>
        </button>
        <button
          aria-label={t('导出 .eml', 'Export .eml')}
          disabled={!raw?.available}
          onClick={() => raw && downloadText(filename, raw.raw, 'message/rfc822')}
        >
          <Icon name="download" size={14} />
          <span>{t('导出 .eml', 'Export .eml')}</span>
        </button>
      </div>
      {raw?.available ? (
        <pre className="kp-raw">{raw.raw}</pre>
      ) : (
        <p>
          {error ||
            (raw
              ? t('本地尚无这封邮件的原始记录。', 'Original message not cached.')
              : t('正在读取…', 'Loading…'))}
        </p>
      )}
    </section>
  );
}

function LetterSkeleton({ label }: { label: string }) {
  return (
    <div className="kp-letter-skeleton" role="status" aria-label={label}>
      <span className="kp-skeleton kp-sk-heading" />
      <span className="kp-skeleton kp-sk-line" />
      <span className="kp-skeleton kp-sk-line" />
      <span className="kp-skeleton kp-sk-line short" />
      <span className="kp-skeleton kp-sk-line" />
      <span className="kp-skeleton kp-sk-line short" />
      <span className="kp-sr-only">{label}</span>
    </div>
  );
}

export function Reader({
  compareFrom,
  openLetter,
  id,
  row,
  box,
  t,
  locale,
  select,
  selectPart,
  notify,
  active,
  onReady,
  aiOpen,
  closeAi,
  overlay,
  divider,
  parent,
  back,
}: Props) {
  const [data, setData] = useState<MailGetResult>();
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [saved] = useState(() =>
    readLocal<{ tab?: Tab; file?: string; positions?: Record<string, number> }>('position/' + id, {}),
  );
  const [tab, setTab] = useState<Tab>(
    compareFrom ? 'versions' : openLetter ? 'letter' : ['raw', 'letter', 'thread', 'files', 'versions'].includes(saved.tab || '') ? saved.tab! : 'letter',
  );
  const [focusPath, setFocusPath] = useState<string | undefined>(saved.file);
  const [headersOpen, setHeadersOpen] = useState(false);
  const headersId = useId();
  const positions = useRef(saved.positions || {});
  const positionKey = tab === 'files' ? tab + '/' + (focusPath || '') : tab;
  const mode = box.diffMode;
  const setMode = (v: DiffMode) => {
    box.setDiffMode(v);
    saveUi({ diffMode: v });
  };
  const [keepDiscussion, setKeepDiscussion] = useState(tab === 'thread');
  const [keepDiff, setKeepDiff] = useState(tab === 'files');
  const [keepLetter, setKeepLetter] = useState(tab === 'letter');
  const [threadBusy, setThreadBusy] = useState(false);
  const [threadError, setThreadError] = useState('');
  const [keepAi, setKeepAi] = useState(false);
  useEffect(() => {
    if (aiOpen && data?.mail) setKeepAi(true);
  }, [aiOpen, data?.mail]);
  useEffect(() => {
    if (active) onReady(data?.mail ? id : undefined);
  }, [active, onReady, id, data?.mail]);
  const threadRequest = useRef<AbortController>();
  const seriesFetch = useRef<string>();
  const [seriesBusy, setSeriesBusy] = useState(false);
  const scroll = useRef<HTMLDivElement>(null);
  const jumpTimer = useRef<ReturnType<typeof setTimeout>>();
  const jumpFrame = useRef<number>();
  function revealSourceElement(el: HTMLElement) {
    if (el instanceof HTMLDetailsElement) el.open = true;
    let parent = el.parentElement;
    while (parent) {
      if (parent instanceof HTMLDetailsElement) parent.open = true;
      parent = parent.parentElement;
    }
    el.tabIndex = -1;
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: 'center' });
    el.classList.remove('kp-citation-target');
    void el.offsetWidth;
    el.classList.add('kp-citation-target');
    clearTimeout(jumpTimer.current);
    jumpTimer.current = setTimeout(() => el.classList.remove('kp-citation-target'), 1600);
  }
  function scrollToSource(line?: number, quote?: string, attempts = 0) {
    const root = scroll.current;
    let el: HTMLElement | null = null;
    if (line !== undefined) {
      const candidates = Array.from(
        root?.querySelectorAll<HTMLElement>('[data-paragraph="' + (line - 1) + '"]') ?? [],
      );
      el = candidates.find((candidate) => !candidate.closest('[hidden]')) ?? null;
    } else if (quote) {
      const candidates = Array.from(
        root?.querySelectorAll<HTMLElement>('.kp-prose p,.kp-prose pre') ?? [],
      );
      el =
        candidates.find(
          (candidate) => !candidate.closest('[hidden]') && candidate.textContent?.includes(quote),
        ) ?? null;
    }
    if (!el && (line !== undefined || quote) && attempts < 12) {
      if (jumpFrame.current !== undefined) cancelAnimationFrame(jumpFrame.current);
      jumpFrame.current = requestAnimationFrame(() => scrollToSource(line, quote, attempts + 1));
      return;
    }
    if (el) revealSourceElement(el);
  }
  useEffect(() => {
    const abort = new AbortController();
    setError('');
    getMail({ id, fetch: true }, abort.signal)
      .then((result) => {
        if (abort.signal.aborted) return;
        setData(result);
        setError(result.error || '');
      })
      .catch((e) => {
        if (!abort.signal.aborted) setError(message(e, t));
      });
    return () => abort.abort();
  }, [id, attempt]);
  useEffect(() => () => threadRequest.current?.abort(), []);
  useEffect(
    () => () => {
      if (jumpFrame.current !== undefined) cancelAnimationFrame(jumpFrame.current);
      clearTimeout(jumpTimer.current);
    },
    [],
  );
  useEffect(() => {
    if (!active || !data?.mail) return;
    const key = id.toLowerCase();
    const pending = pendingSourceJumps.get(key);
    if (!pending) return;
    pendingSourceJumps.delete(key);
    setTab('letter');
    scrollToSource(pending.line, pending.quote);
  }, [active, data?.mail, id]);
  useEffect(() => {
    const summary = data?.summary;
    if (!summary) return;
    const total = summary.patchTotal ?? 0;
    if (total <= 1 && !summary.isCover) return;
    if (total <= 1) return;
    const parts = data?.seriesParts ?? [];
    const present = new Set(parts.map((part) => part.patchIndex));
    const expected = Array.from({ length: total }, (_, index) => index + 1);
    const complete = expected.every((index) => present.has(index));
    if (complete || seriesFetch.current === summary.id) return;
    seriesFetch.current = summary.id;
    const abort = new AbortController();
    setSeriesBusy(true);
    rpc<{ thread?: ThreadView }>('thread.load', { id: summary.id, fetchRemote: true }, abort.signal)
      .then(async () => {
        if (abort.signal.aborted) return;
        const updated = await getMail({ id: summary.id, fetch: false }, abort.signal);
        if (!abort.signal.aborted) {
          setData((prev) =>
            prev
              ? {
                  ...prev,
                  seriesParts: updated.seriesParts ?? prev.seriesParts,
                  thread: updated.thread ?? prev.thread,
                }
              : prev,
          );
        }
      })
      .catch(() => undefined)
      .finally(() => {
        if (!abort.signal.aborted) setSeriesBusy(false);
      });
    return () => abort.abort();
  }, [data?.summary?.id, data?.seriesParts]);
  useLayoutEffect(() => {
    if (!data) return;
    if (tab === 'thread') setKeepDiscussion(true);
    if (tab === 'files') setKeepDiff(true);
    if (tab === 'letter') setKeepLetter(true);
    const el = scroll.current;
    if (el) el.scrollTop = positions.current[positionKey] || 0;
    writeLocal('position/' + id, { tab, file: focusPath, positions: positions.current });
  }, [tab, positionKey, data, focusPath, id, keepDiscussion, keepDiff, keepLetter]);
  const summary = data?.summary;
  const mail = data?.mail;
  const language = box.settings.aiLanguage === 'auto' ? locale : box.settings.aiLanguage;
  const title = summary?.baseSubject || (row.id === id ? row.title : '');
  const star = !!box.flags.favorite[id.toLowerCase()];
  const read = !!box.flags.read?.[id.toLowerCase()];
  const watched = box.flags.watch?.[id.toLowerCase()] !== undefined;
  const thread = data?.thread;
  const files = mail?.patch.files || [];
  const revisions = data?.revisions?.items || [];
  const parts = data?.seriesParts || [];
  const tabIcons = {
    letter: 'envelope',
    raw: 'document',
    thread: 'chat',
    files: 'diff',
    versions: 'versions',
  } as const;
  const tabs: [Tab, string, number?][] = [['letter', t('正文', 'Letter')]];
  tabs.push(['thread', t('讨论', 'Discussion'), Math.max(0, (thread?.count ?? 1) - 1)]);
  if (files.length || !data) tabs.push(['files', t('代码差异', 'Diff'), files.length]);
  if (revisions.length > 1 || (summary?.patchVersion ?? row.version ?? 0) > 1)
    tabs.push(['versions', t('版本', 'Versions'), revisions.length]);
  tabs.push(['raw', t('原始邮件', 'Raw message')]);
  const plain: ReadingTask = {
    action: 'plain',
    scope: 'mail',
    label: t('当前邮件', 'Current mail'),
    source: t('当前邮件', 'Current message') + ' · ' + title,
    citationHint:
      mail && mail.bodyFormat !== 'html'
        ? 'For claims supported by these passages, link [source](https://lore.kernel.org/r/' +
          encodeURIComponent(id) +
          '#P<number>). Passage anchors: ' +
          letterBlocks(mail)
            .slice(0, 8)
            .map((b, i) => 'P' + (i + 1) + '=' + b.text.slice(0, 75))
            .join(' | ')
        : undefined,
  };
  const seriesTask: ReadingTask = {
    action: 'explain',
    scope: 'series',
    label: t('已收录系列邮件', 'Cached series messages') + ' · ' + parts.length,
    source: t('已收录系列邮件', 'Cached series messages') + ' · ' + parts.length,
  };
  const threadTask: ReadingTask = {
    action: 'thread-summary',
    scope: 'thread',
    label: t('讨论焦点', 'Discussion highlights'),
    source: t('已收录讨论', 'Cached thread') + ' · ' + (thread?.count ?? 0),
  };
  const fileTask: ReadingTask = {
    action: 'code-analysis',
    citationHint:
      'For a known new-file line number use [source](https://lore.kernel.org/r/' +
      encodeURIComponent(id) +
      '#L<number>).',
    scope: 'file',
    filePath: focusPath || files[0]?.path,
    label: t('解读当前文件', 'Explain file'),
    source: focusPath || files[0]?.path || '',
  };
  const taskByScope: Partial<Record<import('../../shared/types.js').FollowUpPromptScope, ReadingTask>> = {
    mail: plain,
    ...(mail?.isPatch ? { patch: plain } : { discuss: plain }),
    ...(parts.length > 1 ? { series: seriesTask } : {}),
    ...((thread?.count ?? 0) > 1 ? { thread: threadTask } : {}),
    ...(tab === 'files' && fileTask.filePath ? { file: fileTask } : {}),
  };
  const promptPresets = box.settings.followUpPrompts ?? defaultFollowUpPrompts(t);
  const tasks: ReadingTask[] = promptPresets.flatMap((preset) => {
    if (!preset.visible) return [];
    const task = taskByScope[preset.scope];
    return task ? [{ ...task, label: preset.text }] : [];
  });
  const currentTask = tab === 'files' ? fileTask : tab === 'thread' ? threadTask : plain;
  const sourceMails = [...(thread?.flat.map((n) => n.summary) ?? []), ...parts];
  const evidence = Array.from(
    new Map(
      [...(summary ? [summary] : []), ...sourceMails].map((m) => [
        m.id,
        { id: m.id, title: m.baseSubject || m.subject, author: m.fromName },
      ]),
    ).values(),
  );
  const [review, setReview] = useState<ReviewTarget>();
  const [reviewPath, setReviewPath] = useState('');
  const [devToolsOpen, setDevToolsOpen] = useState(false);
  function inspectReview(target: ReviewTarget) {
    setReviewPath(target.location.path);
    setReview(target);
  }
  function returnToReview() {
    const origin = review?.origin;
    setReview(undefined);
    requestAnimationFrame(() => origin?.focus({ preventScroll: true }));
  }
  const [lineJump, setLineJump] = useState<{ path: string; line: number; sequence: number }>();
  function viewSource(target: string, path?: string, line?: number, quote?: string) {
    if (path && files.some((f) => f.path === path)) {
      showFile(path);
      if (line) setLineJump({ path, line, sequence: Date.now() });
    } else if (target === id) {
      setTab('letter');
      scrollToSource(line, quote);
    } else {
      const source =
        evidence.find((s) => s.id === target) || thread?.flat.find((n) => n.id === target)?.summary;
      if (source) {
        if (line !== undefined || quote !== undefined) {
          pendingSourceJumps.set(target.toLowerCase(), { line, quote });
        }
        select(target, 'title' in source ? source.title : source.baseSubject);
      }
    }
    if (overlay) closeAi();
  }
  const initialSummary: ReadingTask = {
    ...plain,
    action: 'custom',
    label: t('AI 摘要', 'AI summary'),
    citationHint: [
      'Summarize this email in at most three sentences: its main point, the concrete change or question, and the status or evidence stated by the author. If a detail is unknown, omit it. Lead with the main point. Do not add headings.',
      plain.citationHint,
    ]
      .filter(Boolean)
      .join('\n'),
  };
  function showFile(path: string) {
    setFocusPath(path);
    setTab('files');
  }
  async function fetchThread() {
    if (threadRequest.current) return;
    const abort = new AbortController();
    threadRequest.current = abort;
    setThreadBusy(true);
    setThreadError('');
    try {
      const result = await rpc<{ thread?: ThreadView; error?: string }>(
        'thread.load',
        { id, fetchRemote: true },
        abort.signal,
      );
      if (abort.signal.aborted) return;
      if (result.error) setThreadError(result.error);
      if (result.thread) setData((prev) => prev && { ...prev, thread: result.thread });
      if (result.thread && !result.error) {
        const updated = await getMail({ id, fetch: false }, abort.signal);
        if (!abort.signal.aborted) setData({ ...updated, thread: result.thread });
      }
    } catch (e) {
      if (!abort.signal.aborted) setThreadError(message(e, t));
    } finally {
      threadRequest.current = undefined;
      if (!abort.signal.aborted) setThreadBusy(false);
    }
  }
  const author = mail?.fromName || summary?.fromName || (id === row.id ? row.author : '');
  const email = mail?.fromEmail || summary?.fromEmail || (id === row.id ? row.authorEmail : '');
  const sender = author && email && author !== email ? `${author} <${email}>` : email || author;
  const to = mail?.mime?.to ?? mail?.to ?? summary?.to ?? [];
  const cc = mail?.mime?.cc ?? [];
  const sentDate = mail?.rawHeaders?.find(([name]) => name.toLowerCase() === 'date')?.[1]
    || formatDateTime(summary?.date || (id === row.id ? row.date : 0), locale);
  return (
    <>
      <div
        hidden={!!review}
        className="kp-primary-column"
        data-covered={overlay && aiOpen}
        ref={(el) => {
          if (el) el.inert = overlay && aiOpen;
        }}
      >
        {parent && (
          <button className="kp-return" onClick={back}>
            <Icon name="back" size={14} />
            {t('返回 ', 'Back to ')}
            {parent}
          </button>
        )}
        <header className="kp-letterhead">
          <h2>
            <button
              type="button"
              className="kp-header-toggle"
              aria-expanded={headersOpen}
              aria-controls={headersId}
              onClick={() => setHeadersOpen(!headersOpen)}
            >
              <span>{title || t('正在打开邮件…', 'Opening message…')}</span>
              <Icon name="right" size={15} />
            </button>
          </h2>
          <div className="kp-byline">
            <span className="kp-sender" title={summary?.fromEmail}>
              {author}
            </span>
            <span>·</span>
            <span className="kp-origin">{summary?.list || row.list}</span>
            <time>{formatDateTime(summary?.date || row.date, locale)}</time>
            <span className="kp-type">
              <MailKind type={summary?.type || row.type} version={summary?.patchVersion} t={t} />
              {summary?.patchTotal
                ? ' · ' +
                  (summary.isCover
                    ? t(
                        '系列说明 · ' + summary.patchTotal + ' 个补丁',
                        'Cover · ' + summary.patchTotal + ' patches',
                      )
                    : t(
                        '第 ' + summary.patchIndex + ' 个，共 ' + summary.patchTotal + ' 个',
                        'Patch ' + summary.patchIndex + ' of ' + summary.patchTotal,
                      ))
                : ''}
            </span>
            <span className="kp-flex" />
            <Tool
              icon="star"
              label={star ? t('取消收藏', 'Unstar') : t('收藏邮件', 'Star message')}
              active={star}
              onClick={() => void box.favorite(id, !star)}
            />
            <Tool
              icon="check"
              label={read ? t('标记未读', 'Mark as unread') : t('标记已读', 'Mark as read')}
              active={read}
              onClick={() => void box.markRead(id, !read)}
            />
            <Tool
              icon="bell"
              label={watched ? t('取消关注', 'Unfollow updates') : t('关注讨论更新', 'Follow updates')}
              active={watched}
              onClick={() => void box.watch(id, !watched)}
            />
            <Tool
              icon="hash"
              label={t('复制 Message-ID', 'Copy Message-ID')}
              onClick={async () => {
                const ok = await copyText(id);
                notify(ok ? t('已复制 Message-ID', 'Message-ID copied') : t('复制失败', 'Copy failed'));
              }}
            />
            <Tool
              icon="link"
              label={t('复制 Lore 链接', 'Copy Lore link')}
              onClick={async () => {
                const ok = await copyText('https://lore.kernel.org/all/' + encodeURIComponent(id) + '/');
                notify(ok ? t('已复制链接', 'Link copied') : t('复制失败', 'Copy failed'));
              }}
            />
            <Tool
              icon="raw"
              label={t('开发工具', 'Developer tools')}
              onClick={() => setDevToolsOpen(true)}
            />
            <a
              className="kp-tool"
              aria-label={t('在 Lore 打开', 'Open on Lore')}
              data-tooltip={t('在 Lore 打开', 'Open on Lore')}
              href={'https://lore.kernel.org/all/' + encodeURIComponent(id) + '/'}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="external" />
            </a>
          </div>
          <div id={headersId}>
            <Reveal open={headersOpen}>
              <dl className="kp-address-details">
                {sender && <><dt>{t('发件人', 'From')}</dt><dd>{sender}</dd></>}
                {to.length > 0 && <><dt>{t('收件人', 'To')}</dt><dd>{to.join(', ')}</dd></>}
                {cc.length > 0 && <><dt>{t('抄送', 'Cc')}</dt><dd>{cc.join(', ')}</dd></>}
                <dt>{t('发送时间', 'Sent')}</dt><dd>{sentDate}</dd>
              </dl>
            </Reveal>
          </div>
        </header>
        <nav className="kp-tabs" aria-label={t('邮件内容', 'Message views')}>
          {tabs.map(([key, label, count]) => (
            <button
              key={key}
              disabled={!data && key !== 'letter'}
              className="kp-view-button"
              aria-label={count ? label + ' (' + count + ')' : label}
              aria-pressed={tab === key}
              onClick={() => setTab(key)}
            >
              <Icon name={tabIcons[key]} size={14} />
              <span>{label}</span>
              {!!count && <small>{count}</small>}
            </button>
          ))}
          <span className="kp-flex" />
        </nav>
        <div className="kp-reading-layout">
          <div
            className="kp-letter-scroll"
            ref={scroll}
            onScroll={(e) => {
              if (!data || !e.currentTarget.clientHeight) return;
              positions.current[positionKey] = e.currentTarget.scrollTop;
              writeLocal('position/' + id, { tab, file: focusPath, positions: positions.current });
            }}
          >
            {error && (
              <div className="kp-notice" role="alert">
                {error} <button onClick={() => setAttempt((a) => a + 1)}>{t('重新读信', 'Retry')}</button>
              </div>
            )}
            {(keepLetter || tab === 'letter') && (
              <div className="kp-document" hidden={tab !== 'letter'}>
                {mail ? (
                  <>
                    <TranslatableLetter
                      inspect={inspectReview}
                      key={id + language}
                      mail={mail}
                      images={box.settings.loadRemoteImages}
                      language={language}
                      visible={active && tab === 'letter'}
                      autoTranslate={
                        box.settings.autoTranslate &&
                        box.settings.autoTranslateLetter &&
                        active &&
                        tab === 'letter'
                      }
                      budget={box.settings.aiContextBudget}
                      t={t}
                      notify={notify}
                    />
                    <LetterAttachments
                      mail={mail}
                      parts={parts}
                      seriesBusy={seriesBusy}
                      seriesTotal={summary?.patchTotal}
                      select={selectPart}
                      showFile={showFile}
                      t={t}
                    />
                  </>
                ) : (
                  error ? (
                    <p className="kp-muted">{summary?.excerpt}</p>
                  ) : (
                    <LetterSkeleton label={t('正在读取正文…', 'Loading message…')} />
                  )
                )}
              </div>
            )}
            {(tab === 'thread' || keepDiscussion) && (
              <div hidden={tab !== 'thread'}>
                <Discussion
                  inspect={inspectReview}
                  key={id + language}
                  visible={active && tab === 'thread'}
                  autoTranslate={
                    box.settings.autoTranslate &&
                    box.settings.autoTranslateThread &&
                    active &&
                    tab === 'thread'
                  }
                  language={language}
                  budget={box.settings.aiContextBudget}
                  thread={thread}
                  id={id}
                  locale={locale}
                  t={t}
                  busy={threadBusy}
                  error={threadError}
                  load={fetchThread}
                  open={(next) => {
                    if (next === id) {
                      setTab('letter');
                      return;
                    }
                    const summary = thread?.flat.find((n) => n.id === next)?.summary;
                    select(
                      next,
                      summary?.baseSubject || summary?.subject,
                      summary
                        ? inboxRow({
                            kind: 'mail',
                            summary,
                            favorite: !!box.flags.favorite[next.toLowerCase()],
                            replyCount: 0,
                            isReply: !!summary.inReplyTo,
                          })
                        : undefined,
                    );
                  }}
                />
              </div>
            )}
            {(tab === 'files' || keepDiff) && mail && (
              <div className="kp-diff-view" hidden={tab !== 'files'}>
                <Changes
                  mail={mail}
                  t={t}
                  notify={notify}
                  path={focusPath}
                  selectPath={setFocusPath}
                  lineJump={lineJump}
                  mode={mode}
                  setMode={setMode}
                />
              </div>
            )}
            {tab === 'versions' && mail && (
              <Versions
                mail={mail}
                items={revisions}
                compareFrom={compareFrom}
                t={t}
                select={(revisionId, revisionTitle, revision) =>
                  select(
                    revisionId,
                    revisionTitle,
                    revision
                      ? {
                          key: revision.id,
                          id: revision.id,
                          list: summary?.list || row.list,
                          title: revision.subject,
                          author: revision.author,
                          date: revision.date,
                          type: 'patch',
                          ...(revision.version === undefined ? {} : { version: revision.version }),
                          ...(revision.total === undefined ? {} : { parts: revision.total }),
                          memberIds: [revision.id],
                          replies: 0,
                        }
                      : undefined,
                  )
                }
                original={() => {
                  setTab('letter');
                  requestAnimationFrame(() =>
                    scroll.current?.querySelector('[data-change-note]')?.scrollIntoView({ block: 'center' }),
                  );
                }}
                onSearchVersions={async () => {
                  const result = await rpc<{
                    revisions: import('../../shared/types.js').RevisionsView | null;
                    seriesParts: MailSummary[];
                    hits: number;
                    lists: string[];
                    errors: string[];
                  }>('versions.refresh', { id });
                  const updated = await getMail({ id, fetch: false });
                  setData((prev) =>
                    prev
                      ? {
                          ...prev,
                          revisions: updated.revisions ?? result.revisions ?? prev.revisions,
                          seriesParts:
                            updated.seriesParts?.length || result.seriesParts.length
                              ? updated.seriesParts ?? result.seriesParts
                              : prev.seriesParts,
                        }
                      : prev,
                  );
                  return result;
                }}
              />
            )}
            {tab === 'raw' && (
              <RawMessage
                id={id}
                filename={exportName(
                  summary || { baseSubject: row.title, id, patchVersion: row.version },
                  'eml',
                )}
                t={t}
                notify={notify}
              />
            )}
          </div>
        </div>
      </div>
      {review && (
        <div className="kp-primary-column kp-review-diff" data-covered={overlay && aiOpen}
          ref={(el) => { if (el) el.inert = overlay && aiOpen; }}>
          <button className="kp-return" onClick={returnToReview}>
            <Icon name="back" size={14} /> {t('返回评审意见', 'Back to review comment')}
          </button>
          <h3>{review.mail.subject}</h3>
          <div className="kp-diff-view">
            <Changes mail={review.mail} path={reviewPath} selectPath={setReviewPath} mode={mode} setMode={setMode}
              notify={notify} t={t} lineJump={review.location} />
          </div>
        </div>
      )}
      {divider}
      {(aiOpen || keepAi) && data?.mail && (
        <aside
          hidden={!aiOpen}
          ref={(el) => {
            if (el) el.inert = !aiOpen;
          }}
          className="kp-companion kp-analysis"
          aria-label={t('AI 阅读助手', 'AI reading assistant')}
        >
          <AnalysisView
            key={id + language + box.settings.aiModel + box.settings.aiProvider}
            id={id}
            timeline={
              data && (
                <Timeline
                  data={data}
                  lists={box.settings.watchedLists}
                  language={language}
                  locale={locale}
                  budget={box.settings.aiContextBudget}
                  t={t}
                  open={select}
                />
              )
            }
            initial={initialSummary}
            choices={tasks}
            current={currentTask}
            evidence={evidence}
            showSuggestions={box.settings.showFollowUpSuggestions !== false}
            viewSource={viewSource}
            language={language}
            t={t}
            notify={notify}
            close={box.settings.autoAiAnalysis ? undefined : closeAi}
          />
        </aside>
      )}
      {devToolsOpen && (
        <DeveloperTools
          id={id}
          parts={parts}
          revisions={revisions}
          patchVersion={summary?.patchVersion}
          trailers={mail?.patch?.trailers ?? {}}
          t={t}
          notify={notify}
          close={() => setDevToolsOpen(false)}
        />
      )}
    </>
  );
}
