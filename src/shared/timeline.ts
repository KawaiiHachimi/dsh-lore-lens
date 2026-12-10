import type { MailSummary } from './types.js';

const DAY = 86_400_000;
export const DEFAULT_TIMELINE_DAYS = 7;
export function timelineWindow(days: number, now = Date.now()) {
  if (!Number.isSafeInteger(days) || days < 1) throw new Error('Expected a positive number of days');
  return { from: Math.max(0, now - days * DAY), to: now };
}

const common = new Set(
  'patch rfc linux kernel driver drivers fix fixes fixing update updates add adds support remove change changes improve handle initial allow avoid when with for from into the and this that use using missing net next vger series review re cover letter code common cleanup return error during before after instead correctly'.split(
    ' ',
  ),
);
function words(value: string): string[] {
  return [
    ...new Set(
      (value.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g) ?? []).filter(
        (w) => !common.has(w) && !/^v?\d+$/.test(w),
      ),
    ),
  ];
}
export interface TimelineSource {
  mail: MailSummary;
  reason: 'thread' | 'revision' | 'series' | 'files' | 'subject' | 'terms';
}
export function searchTerms(anchor: MailSummary, proposals: string[]): string[] {
  const available = new Set(words([anchor.baseSubject, anchor.excerpt, ...(anchor.files ?? [])].join(' ')));
  const proposed = proposals.flatMap(words).filter((w) => available.has(w));
  const files = (anchor.files ?? [])
    .map((p) =>
      p
        .split('/')
        .pop()!
        .replace(/\.[^.]+$/, ''),
    )
    .flatMap(words);
  return [...new Set([...proposed.slice(0, 3), ...files.slice(0, 2), ...words(anchor.baseSubject)])].slice(
    0,
    7,
  );
}

export function relatedMail(
  anchor: MailSummary,
  candidates: MailSummary[],
  known: Map<string, TimelineSource['reason']>,
  days: number,
  now: number,
  terms: string[],
): TimelineSource[] {
  const { from, to } = timelineWindow(days, now);
  const key = anchor.id.toLowerCase();
  const refs = new Set([
    key,
    ...(anchor.references || []).map((id) => id.toLowerCase()),
    ...(anchor.inReplyTo ? [anchor.inReplyTo.toLowerCase()] : []),
  ]);
  const files = new Set(anchor.files || []);
  const primary = new Set(words(anchor.baseSubject));
  const byId = new Map<string, { source: TimelineSource; score: number }>();
  for (const mail of candidates) {
    const id = mail.id.toLowerCase();
    if (!id || id === key || !Number.isFinite(mail.date) || mail.date < from || mail.date > to) continue;
    const candidateWords = new Set(words(mail.baseSubject + ' ' + (mail.excerpt || '')));
    const shared = [...primary].filter((w) => candidateWords.has(w)).length;
    const termMatches = terms.filter((w) => candidateWords.has(w));
    let reason = known.get(id);
    if (
      !reason &&
      [...(mail.references || []), mail.inReplyTo || '', mail.id].some((v) => refs.has(v.toLowerCase()))
    )
      reason = 'thread';
    if (!reason && anchor.seriesKey && anchor.seriesKey === mail.seriesKey) reason = 'series';
    if (!reason && mail.files?.some((p) => files.has(p))) reason = 'files';
    if (!reason && primary.size && anchor.baseSubject.toLowerCase() === mail.baseSubject.toLowerCase())
      reason = 'subject';
    if (
      !reason &&
      (shared >= 2 || (termMatches.some((w) => /[_\d]/.test(w)) && (shared || termMatches.length >= 2)))
    )
      reason = 'terms';
    if (!reason) continue;
    const score =
      { thread: 100, revision: 96, series: 93, files: 75, subject: 80, terms: 35 }[reason] +
      Math.min(shared, 8);
    const previous = byId.get(id);
    if (
      !previous ||
      previous.score < score ||
      (previous.score === score && !previous.source.mail.excerpt && mail.excerpt)
    )
      byId.set(id, { source: { mail, reason }, score });
  }
  return [...byId.values()]
    .sort(
      (a, b) =>
        b.score - a.score ||
        b.source.mail.date - a.source.mail.date ||
        a.source.mail.id.localeCompare(b.source.mail.id),
    )
    .map((v) => v.source);
}
