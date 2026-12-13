import { Fragment, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { ParsedMail, MailSummary, SeriesReviewResult } from '../../shared/types.js';
import type { Translate } from '../i18n.js';
import { copyText, rpc } from '../api.js';
import { sanitizeMailHtml } from '../sanitize.js';
import type { ReviewMatch } from './review-links.js';
import { letterBlocks } from './letter-blocks.js';
import { DisclosureAction, DisclosureTitle, Reveal, Icon, message } from './ui.js';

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
  seriesBusy,
  seriesTotal,
  select,
  showFile,
  t,
}: {
  mail: ParsedMail;
  parts: MailSummary[];
  seriesBusy?: boolean;
  seriesTotal?: number;
  select: (mail: MailSummary) => void;
  showFile: (path: string) => void;
  t: Translate;
}) {
  const [all, setAll] = useState(false);
  const [allFiles, setAllFiles] = useState(false);
  const [review, setReview] = useState<SeriesReviewResult>();
  const [reviewBusy, setReviewBusy] = useState(false);
  const [reviewError, setReviewError] = useState('');
  const index = parts.findIndex((p) => p.id === mail.id);
  const files = mail.patch.files;
  const maxSize = Math.max(1, ...files.map((f) => f.additions + f.deletions));
  useEffect(() => {
    if (parts.length <= 1) return;
    const abort = new AbortController();
    setReviewBusy(true);
    setReviewError('');
    rpc<SeriesReviewResult>('series.review', { id: mail.id }, abort.signal)
      .then((result) => {
        if (!abort.signal.aborted) setReview(result);
      })
      .catch((e) => {
        if (!abort.signal.aborted) setReviewError(message(e, t));
      })
      .finally(() => {
        if (!abort.signal.aborted) setReviewBusy(false);
      });
    return () => abort.abort();
  }, [mail.id, parts.length, t]);
  async function loadMissingReviews() {
    setReviewBusy(true);
    setReviewError('');
    try {
      setReview(await rpc<SeriesReviewResult>('series.review', { id: mail.id, fetch: true }));
    } catch (e) {
      setReviewError(message(e, t));
    } finally {
      setReviewBusy(false);
    }
  }
  const reviewByPart = new Map((review?.parts ?? []).map((part) => [part.id, part]));
  const reviewTargets = parts.filter((part) => !part.isCover);
  const trackedParts = reviewTargets.length > 0 ? reviewTargets : parts;
  const reviewCount = (key: 'reviewedBy' | 'ackedBy' | 'testedBy') =>
    trackedParts.filter((part) => (reviewByPart.get(part.id)?.[key].length ?? 0) > 0).length;
  const tagsTitle = (partId: string) => {
    const info = reviewByPart.get(partId);
    if (info === undefined) return '';
    return [
      info.reviewedBy.length > 0 ? `Reviewed-by: ${info.reviewedBy.join(', ')}` : '',
      info.ackedBy.length > 0 ? `Acked-by: ${info.ackedBy.join(', ')}` : '',
      info.testedBy.length > 0 ? `Tested-by: ${info.testedBy.join(', ')}` : '',
    ].filter(Boolean).join('\n');
  };
  return (
    <>
      {(parts.length > 1 || (seriesTotal ?? 0) > 1) && (
        <details open className="kp-attachment">
          <DisclosureTitle>
            <Icon name="envelope" />
            {t('补丁系列', 'Patch series')} <small>{parts.length}</small>
          </DisclosureTitle>
          <div className="kp-series-nav">
            {t('系列位置', 'Series position')} {Math.max(0, index + 1)} / {parts.length}
            {seriesBusy && (
              <small role="status">{t(' · 正在加载完整系列…', ' · Loading full series…')}</small>
            )}
            {!seriesBusy && (() => {
              const total = seriesTotal ?? 0;
              const cached = parts.filter((part) => (part.patchIndex ?? 0) > 0).length;
              if (total <= 0 || cached >= total) return null;
              return (
                <small>
                  {' · '}
                  {t(
                    `仅收录 ${cached} / ${total} 个补丁`,
                    `${cached} / ${total} patches cached`,
                  )}
                </small>
              );
            })()}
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
          <div className="kp-series-review" role="status">
            {review ? (
              <>
                <span className="kp-review-chip" data-kind="reviewed">
                  {t('已评审', 'Reviewed')} {reviewCount('reviewedBy')}/{trackedParts.length}
                </span>
                <span className="kp-review-chip" data-kind="acked">
                  {t('已确认', 'Acked')} {reviewCount('ackedBy')}/{trackedParts.length}
                </span>
                <span className="kp-review-chip" data-kind="tested">
                  {t('已测试', 'Tested')} {reviewCount('testedBy')}/{trackedParts.length}
                </span>
                {review.missing > 0 && (
                  <button
                    type="button"
                    className="kp-review-load"
                    disabled={reviewBusy}
                    onClick={() => void loadMissingReviews()}
                  >
                    {reviewBusy
                      ? t('加载中…', 'Loading…')
                      : t(`加载缺失评审（${review.missing}）`, `Load missing (${review.missing})`)}
                  </button>
                )}
                {reviewError && <span role="alert">{reviewError}</span>}
              </>
            ) : reviewBusy ? (
              <span>{t('正在读取评审状态…', 'Reading review status…')}</span>
            ) : reviewError ? (
              <span role="alert">{reviewError}</span>
            ) : null}
          </div>
          {parts.map((part, i) => (
            <Reveal
              key={part.id}
              open={all || parts.length <= 5 || i === 0 || Math.abs(i - Math.max(index, 1)) <= 1}
            >
              <button disabled={part.id === mail.id} onClick={() => select(part)}>
                <code>{part.isCover ? '00' : String(part.patchIndex ?? '–').padStart(2, '0')}</code>
                <span>{part.baseSubject}</span>
                {reviewByPart.get(part.id) && (
                  <span className="kp-review-tags" title={tagsTitle(part.id)}>
                    {(reviewByPart.get(part.id)?.reviewedBy.length ?? 0) > 0 && (
                      <span data-kind="reviewed">R{reviewByPart.get(part.id)!.reviewedBy.length}</span>
                    )}
                    {(reviewByPart.get(part.id)?.ackedBy.length ?? 0) > 0 && (
                      <span data-kind="acked">A{reviewByPart.get(part.id)!.ackedBy.length}</span>
                    )}
                    {(reviewByPart.get(part.id)?.testedBy.length ?? 0) > 0 && (
                      <span data-kind="tested">T{reviewByPart.get(part.id)!.testedBy.length}</span>
                    )}
                  </span>
                )}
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
      <PatchMeta mail={mail} t={t} />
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

function PatchMeta({ mail, t }: { mail: ParsedMail; t: Translate }) {
  const [copied, setCopied] = useState('');
  const trailers = mail.patch?.trailers ?? {};
  const baseCommit = trailers['Base-commit'] ?? trailers['base-commit'] ?? [];
  const prereqs = trailers['Prerequisite-patch-id'] ?? trailers['prerequisite-patch-id'] ?? [];
  const changeIds = trailers['Change-Id'] ?? trailers['change-id'] ?? [];
  const fixes = trailers['Fixes'] ?? [];
  const links = trailers['Link'] ?? [];
  if (baseCommit.length + prereqs.length + changeIds.length + fixes.length + links.length === 0) {
    return null;
  }
  async function copy(label: string, value: string) {
    const ok = await copyText(value);
    if (!ok) return;
    setCopied(label);
    window.setTimeout(() => setCopied((current) => (current === label ? '' : current)), 1500);
  }
  const row = (label: string, value: string, display?: ReactNode, mono = true) => (
    <div className="kp-meta-row" key={label + value}>
      <dt title={label}>{label}</dt>
      <dd className={mono ? 'kp-meta-mono' : undefined} title={value}>
        {display ?? value}
      </dd>
      {mono && (
        <button
          type="button"
          className="kp-btn kp-copy-inline"
          onClick={() => void copy(label + value, value)}
        >
          {copied === label + value ? t('已复制', 'Copied') : t('复制', 'Copy')}
        </button>
      )}
    </div>
  );
  const fixDisplay = (value: string) => {
    const match = /^([0-9a-f]{7,40})\s*(?:\((.*)\))?/i.exec(value.trim());
    if (match === null) return value;
    const sha = match[1];
    const title = match[2]?.replace(/^["']|["']$/g, '');
    return (
      <>
        <code>{sha}</code>
        {title && title !== '' && <span className="kp-meta-title">{title}</span>}
      </>
    );
  };
  return (
    <details open className="kp-attachment kp-patch-meta">
      <DisclosureTitle>
        <Icon name="patch" />
        {t('提交基线与依赖', 'Base and dependencies')}
      </DisclosureTitle>
      <dl className="kp-meta-list">
        {baseCommit.map((value) => row(t('基线提交', 'Base commit'), value, value.slice(0, 16)))}
        {prereqs.map((value, index) =>
          row(
            t('依赖补丁 ', 'Prerequisite ') + (index + 1),
            value,
            value.length > 20 ? value.slice(0, 20) + '…' : value,
          ),
        )}
        {changeIds.map((value) => row(t('变更标识', 'Change-Id'), value))}
        {fixes.map((value, index) =>
          row(t('修复提交', 'Fixes') + (fixes.length > 1 ? ' ' + (index + 1) : ''), value, fixDisplay(value)),
        )}
        {links.map((value, index) => (
          <div className="kp-meta-row" key={'link' + index}>
            <dt>{t('链接', 'Link')}</dt>
            <dd>
              <a href={value} target="_blank" rel="noopener noreferrer">
                {value}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </details>
  );
}
