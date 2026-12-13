import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { ParsedMail } from '../../shared/types.js';
import { copyText } from '../api.js';
import { translatePassages, passageLimit, type TranslationOptions } from './translate-passages.js';
import { useReviewMatches, type InspectReview } from './review-links.js';
import { LetterText } from './letter.js';
import { Icon, Tool, message } from './ui.js';

interface Passage {
  node: Text;
  start: number;
  end: number;
  original: string;
  translation?: string;
}
interface Sheet {
  passages: Passage[];
  cursor: number;
}

/** Render the same safe document twice. Model output can only replace text nodes in the reading copy. */
function makeSheet(source: HTMLElement, target: HTMLElement, cap: number): Sheet {
  target.replaceChildren(...Array.from(source.childNodes, (node) => node.cloneNode(true)));
  const walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT);
  const passages: Passage[] = [];
  while (walker.nextNode()) {
    const node = walker.currentNode as Text,
      original = node.data;
    if (
      !original.trim() ||
      !/\p{L}/u.test(original) ||
      /^\s*(?:https?:\/\/|\S+@\S+\s*$)/i.test(original) ||
      node.parentElement?.closest('pre:not(.kp-quoted-text),code,kbd,samp,summary,[translate="no"],.kp-signature')
    )
      continue;
    for (let start = 0; start < original.length; ) {
      let end = Math.min(start + cap - 24, original.length);
      if (end < original.length) {
        const space = original.lastIndexOf(' ', end);
        if (space > start + cap / 3) end = space + 1;
      }
      if (original.slice(start, end).trim()) passages.push({ node, original, start, end });
      start = end;
    }
  }
  return { passages, cursor: 0 };
}

interface BodyProps extends TranslationOptions {
  inspect: InspectReview;
  mail: ParsedMail;
  visible: boolean;
  images: boolean;
  autoTranslate?: boolean;
}

function useTranslatedBody({ mail, language, budget, visible, images, t, inspect }: BodyProps, translated: boolean) {
  const source = useRef<HTMLDivElement>(null),
    target = useRef<HTMLDivElement>(null),
    sheet = useRef<Sheet>();
  const [pending, setPending] = useState(0),
    [error, setError] = useState('');
  const [retry, setRetry] = useState(0);
  const cap = passageLimit(budget);
  useLayoutEffect(() => {
    sheet.current = undefined;
    setPending(0);
    setError('');
  }, [mail, language, images, cap]);
  useLayoutEffect(() => {
    if (translated && !sheet.current && source.current && target.current) {
      sheet.current = makeSheet(source.current, target.current, cap);
      setPending(sheet.current.passages.length);
    }
    if (!sheet.current) return;
    const from = (translated ? source : target).current?.querySelectorAll('details');
    const to = (translated ? target : source).current?.querySelectorAll('details');
    from?.forEach((fold, i) => { if (to?.[i]) to[i].open = fold.open; });
  }, [mail, images, language, cap, translated]);
  useEffect(() => {
    if (!translated || !visible || !sheet.current) return;
    const doc = sheet.current,
      abort = new AbortController();
    async function translate() {
      const remaining = doc.passages.slice(doc.cursor).map((p) => p.original.slice(p.start, p.end));
      for await (const { values } of translatePassages(remaining, mail.id, { language, budget, t }, abort.signal)) {
        if (abort.signal.aborted) return;
        const changed = new Set<Text>();
        values.forEach((value, i) => {
          const p = doc.passages[doc.cursor + i],
            chunk = p.original.slice(p.start, p.end);
          p.translation = chunk.replace(/^(\s*)[\s\S]*?(\s*)$/, (_m, a, b) => a + value + b);
          changed.add(p.node);
        });
        for (const node of changed) {
          const pieces = doc.passages.filter((p) => p.node === node);
          let offset = 0,
            text = '';
          const original = pieces[0].original;
          for (const p of pieces) {
            text += original.slice(offset, p.start) + (p.translation ?? original.slice(p.start, p.end));
            offset = p.end;
          }
          node.data = text + original.slice(offset);
        }
        doc.cursor += values.length;
        setPending(doc.passages.length - doc.cursor);
      }
    }
    translate().catch((e) => {
      if (!abort.signal.aborted) setError(message(e, t));
    });
    return () => abort.abort();
  }, [translated, visible, mail, images, language, budget, retry, t]);
  const matches = useReviewMatches(mail, visible);
  useLayoutEffect(() => {
    if (!translated || !target.current || !source.current) return;
    for (const slot of target.current.querySelectorAll<HTMLElement>('.kp-review-slot')) {
      const current = source.current.querySelector(`[data-slot="${slot.dataset.slot}"]`);
      if (current) slot.replaceChildren(...Array.from(current.childNodes, (node) => node.cloneNode(true)));
    }
  }, [matches, translated, mail, images, language, cap]);
  function followQuote(event: React.MouseEvent) {
    const button = (event.target as Element).closest<HTMLElement>('button[data-review-index]');
    const match = button && matches[Number(button.dataset.reviewIndex)];
    if (button && match) inspect({ mail: match.mail, location: match.location, origin: button });
  }
  const running = translated && !error && pending > 0;
  const content = (
    <>
      {translated && error && (
        <div className="kp-notice" role="alert">
          {error}
          <button
            onClick={() => {
              setError('');
              setRetry((v) => v + 1);
            }}
          >
            {t('重试', 'Retry')}
          </button>
        </div>
      )}
      <div ref={source} hidden={translated} onClick={followQuote}>
        <LetterText mail={mail} images={images} t={t} matches={matches} />
      </div>
      <div ref={target} hidden={!translated} onClick={followQuote} />
    </>
  );
  return { content, running, readText: () => (translated ? target : source).current?.innerText || '' };
}

export function TranslatedReply(props: BodyProps & { translated: boolean }) {
  const { content, running } = useTranslatedBody(props, props.translated);
  return <>{running && <small role="status">{props.t('正在翻译…', 'Translating…')}</small>}{content}</>;
}

export function TranslatableLetter(props: BodyProps & { notify: (s: string) => void }) {
  const { mail, t, notify, autoTranslate } = props;
  const [translated, setTranslated] = useState(false);
  useEffect(() => {
    if (autoTranslate) setTranslated(true);
  }, [autoTranslate, mail.id]);
  const { content, running, readText } = useTranslatedBody(props, translated);
  return (
    <article className="kp-letter-card">
      <header className="kp-section-head">
        <h3>
          {mail.isCover
            ? t('系列说明', 'Cover letter')
            : mail.isPatch
              ? t('补丁说明', 'Patch description')
              : t('邮件正文', 'Message')}
        </h3>
        <span className="kp-flex" />
        {running && <small role="status">{t('正在翻译…', 'Translating…')}</small>}
        <button className="kp-btn" aria-pressed={translated} onClick={() => setTranslated(!translated)}>
          <Icon name="translate" size={14} />
          {translated ? t('显示原文', 'Show original') : t('翻译', 'Translate')}
        </button>
        <Tool
          icon="copy"
          label={t('复制正文', 'Copy body')}
          onClick={async () =>
            notify(
              (await copyText(readText()))
                ? t('已复制', 'Copied')
                : t('复制失败', 'Copy failed'),
            )
          }
        />
      </header>
      {content}
    </article>
  );
}
