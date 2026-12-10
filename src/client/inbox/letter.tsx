import { Fragment, useMemo, useState } from 'react';
import type { ParsedMail, MailSummary } from '../../shared/types.js';
import type { Translate } from '../i18n.js';
import { sanitizeMailHtml } from '../sanitize.js';
import type { ReviewMatch } from './review-links.js';
import { letterBlocks } from './letter-blocks.js';
import { DisclosureAction, DisclosureTitle, Reveal, Icon } from './ui.js';

function linkedText(text: string) {
  return text.split(/(https?:\/\/[^\s<>"\]]+)/g).map((part, i) => {
    if (!/^https?:\/\//.test(part)) return part;
    const url = part.replace(/[.,;]+$/, '');
    return (
      <span key={i}>
        <a href={url} target="_blank" rel="noopener noreferrer">
          {url}
        </a>
        {part.slice(url.length)}
      </span>
    );
  });
}

function QuotedText({ text }: { text: string }) {
  const fences = new Map<number, string>();
  let signatureDepth: number | undefined;
  let diffDepth: number | undefined;
  return (
    <pre className="kp-quoted-text">
      {text.split('\n').map((line, i) => {
        const prefix = line.match(/^(?:> ?)+/)?.[0] || '';
        const depth = prefix.split('>').length - 1;
        const body = line.slice(prefix.length);
        for (const level of fences.keys()) if (level > depth) fences.delete(level);
        if (signatureDepth !== undefined && depth < signatureDepth) signatureDepth = undefined;
        if (/^--\s*$/.test(body)) signatureDepth = depth;
        if (/^(?:diff --git |--- (?:a\/|\/dev\/null)|@@ -)/.test(body)) diffDepth = depth;
        if (diffDepth !== undefined && (depth < diffDepth || !/^(?:[ +@\\-]|diff |index |new |old |deleted |rename |similarity |Binary )/.test(body)))
          diffDepth = undefined;
        const fence = body.trimStart().match(/^(`{3,}|~{3,})/)?.[1];
        const open = fences.get(depth);
        if (open && body.trim().startsWith(open)) fences.delete(depth);
        else if (!open && fence) fences.set(depth, fence);
        const literal =
          !!(open || fence) || signatureDepth !== undefined || diffDepth !== undefined ||
          /^(?:\t| {2,}|[+-]\S|(?:[\w-]+-by|Fixes|Link|Cc):|#(?:include|define)\b)/i.test(body) ||
          /[;{}]\s*$/.test(body);
        return (
          <Fragment key={i}>
            {i > 0 && '\n'}
            {prefix}
            {literal ? (
              <span translate="no">{linkedText(body)}</span>
            ) : (
              body.split(/(`[^`]+`)/).map((part, j) =>
                part.startsWith('`') ? <code key={j}>{part}</code> : <Fragment key={j}>{linkedText(part)}</Fragment>,
              )
            )}
          </Fragment>
        );
      })}
    </pre>
  );
}

export function LetterText({ mail, images, t, matches }: { mail: ParsedMail; images: boolean; t: Translate; matches?: ReviewMatch[] }) {
  const html = useMemo(
    () =>
      mail.bodyFormat === 'html' && mail.bodyHtml
        ? sanitizeMailHtml(mail.bodyHtml, {
            allowRemoteImages: images,
            blockedLabel: () => t('[远程图片]', '[Remote image]'),
          }).html
        : undefined,
    [mail, images, t],
  );
  if (html) return <div className="kp-prose" dangerouslySetInnerHTML={{ __html: html }} />;
  return (
    <div className="kp-prose">
      {letterBlocks(mail).map((b, i) => {
        const content = linkedText(b.text);
        if (b.kind === 'quote' || b.kind === 'signature')
          return (
            <details key={i} data-paragraph={i} className="kp-fold">
              <DisclosureTitle>
                {b.kind === 'quote'
                  ? t('引用邮件', 'Quoted message')
                  : t('签署与引用', 'Sign-off and references')}
              </DisclosureTitle>
              {b.kind === 'quote' && <div className="kp-review-slot" data-slot={i} translate="no">
                {matches?.map((m, j) => m.index === i && <button key={j} type="button"
                  className="kp-review-link" data-review-index={j}>
                  <Icon name="diff" size={13} /> {t('查看对应差异', 'View matching diff')} · {m.location.path}:{m.location.line}
                </button>)}
              </div>}
              {b.kind === 'quote' ? <QuotedText text={b.text} /> : <pre>{content}</pre>}
            </details>
          );
        if (b.kind === 'code')
          return (
            <pre key={i} data-paragraph={i}>
              {content}
            </pre>
          );
        if (b.kind === 'list')
          return (
            <ul key={i} data-paragraph={i}>
              {b.text.split(/\n(?=\s*(?:[-*+]|\d+[.)])\s)/).map((li, j) => (
                <li key={j}>{linkedText(li.replace(/^\s*(?:[-*+]|\d+[.)])\s+/, ''))}</li>
              ))}
            </ul>
          );
        if (b.kind === 'changelog')
          return (
            <blockquote key={i} data-paragraph={i} data-change-note>
              {content}
            </blockquote>
          );
        return (
          <p key={i} data-paragraph={i}>
            {linkedText(b.text.replace(/\n/g, ' '))}
          </p>
        );
      })}
    </div>
  );
}

export function LetterAttachments({
  mail,
  parts,
  select,
  showFile,
  t,
}: {
  mail: ParsedMail;
  parts: MailSummary[];
  select: (mail: MailSummary) => void;
  showFile: (path: string) => void;
  t: Translate;
}) {
  const [all, setAll] = useState(false);
  const [allFiles, setAllFiles] = useState(false);
  const index = parts.findIndex((p) => p.id === mail.id);
  const files = mail.patch.files;
  const maxSize = Math.max(1, ...files.map((f) => f.additions + f.deletions));
  return (
    <>
      {parts.length > 1 && (
        <details open className="kp-attachment">
          <DisclosureTitle>
            <Icon name="envelope" />
            {t('补丁系列', 'Patch series')} <small>{parts.length}</small>
          </DisclosureTitle>
          <div className="kp-series-nav">
            {t('系列位置', 'Series position')} {Math.max(0, index + 1)} / {parts.length}
            <span className="kp-flex" />
            {[
              [-1, t('上一封', 'Previous')],
              [1, t('下一封', 'Next')],
            ].map(([d, label]) => {
              const target = parts[index + Number(d)];
              return (
                <button key={d} disabled={!target} onClick={() => select(target)}>
                  {label}
                </button>
              );
            })}
          </div>
          {parts.map((part, i) => (
            <Reveal
              key={part.id}
              open={all || parts.length <= 5 || i === 0 || Math.abs(i - Math.max(index, 1)) <= 1}
            >
              <button disabled={part.id === mail.id} onClick={() => select(part)}>
                <code>{part.isCover ? '00' : String(part.patchIndex ?? '–').padStart(2, '0')}</code>
                <span>{part.baseSubject}</span>
                <Icon name="right" size={12} />
              </button>
            </Reveal>
          ))}
          {parts.length > 5 && (
            <DisclosureAction expanded={all} onClick={() => setAll(!all)}>
              {all ? t('收起系列目录', 'Collapse series list') : t('显示完整系列', 'Show complete series')}
            </DisclosureAction>
          )}
        </details>
      )}
      {files.length > 0 && (
        <details open className="kp-attachment">
          <DisclosureTitle>
            <Icon name="files" />
            {t('变更文件', 'Changed files')}{' '}
            <small>
              {files.length} · +{mail.patch.additions} −{mail.patch.deletions}
            </small>
          </DisclosureTitle>
          {files.map((f, i) => (
            <Reveal key={f.path} open={allFiles || i < 5}>
              <button onClick={() => showFile(f.path)}>
                <span className="kp-path">{f.path}</span>
                <small className="kp-plus">+{f.additions}</small>
                <small className="kp-minus">−{f.deletions}</small>
                <i className="kp-statbar" aria-hidden="true">
                  <i style={{ width: (100 * f.additions) / maxSize + '%' }} />
                  <b style={{ width: (100 * f.deletions) / maxSize + '%' }} />
                </i>
              </button>
            </Reveal>
          ))}
          {files.length > 5 && (
            <DisclosureAction expanded={allFiles} onClick={() => setAllFiles(!allFiles)}>
              {allFiles ? t('收起文件列表', 'Collapse file list') : t('显示全部文件', 'Show all files')}
            </DisclosureAction>
          )}
        </details>
      )}
    </>
  );
}
