/** Patch series grouping and conservative revision linking. */
import type { MailSummary, RevisionsView } from '../../shared/types.js';
import { normalizeMsgIdKey, sha1Hex, truncateText } from './encoding.js';
import { normalizeTitle } from './subject.js';

export function revisionSearchQuery(
  summary: Pick<MailSummary, 'fromEmail' | 'baseSubject' | 'subject'>,
): string {
  const clean = (value: string) => value.replace(/"/g, ' ').replace(/\s+/g, ' ').trim();
  const title = clean(summary.baseSubject || summary.subject);
  const author = clean(summary.fromEmail);
  const parts: string[] = [];
  if (author !== '') parts.push(`author:"${author}"`);
  if (title !== '') parts.push(`subject:"${title}"`);
  return parts.join(' ');
}

export interface SeriesGroup {
  key: string;
  authorEmail: string;
  baseTitle: string;
  titleKey: string;
  version?: number;
  total?: number;
  coverId?: string;
  rootIds: string[];
  parts: MailSummary[];
  files: string[];
  list: string;
  latestDate: number;
}

export interface RevisionLink {
  titleKey: string;
  authorEmail: string;
  total?: number;
  versions: MailSummary[];
  groups: SeriesGroup[];
}

export interface SeriesResolution {
  seriesKeyById: Map<string, string>;
  groups: Map<string, SeriesGroup>;
  revisionsByKey: Map<string, RevisionsView>;
}

function filesOverlap(a: string[] | undefined, b: string[] | undefined): number {
  if (a === undefined || b === undefined || a.length === 0 || b.length === 0) return 0;
  const setB = new Set(b);
  let hit = 0;
  for (const file of a) if (setB.has(file)) hit += 1;
  return hit / Math.max(a.length, b.length);
}

function mailTitleKey(summary: MailSummary, cover?: MailSummary): string {
  const source = cover ?? summary;
  return normalizeTitle(source.baseSubject || source.subject);
}

function seriesDisplayTitle(summary: MailSummary): string {
  return summary.baseSubject || summary.subject;
}

/**
 * Resolve series membership through thread reply relationships, patch index/total,
 * and author identity. Never merges by loose subject similarity.
 */
export function resolveSeries(mails: MailSummary[]): SeriesResolution {
  const byKey = new Map<string, MailSummary>();
  for (const mail of mails) {
    const key = normalizeMsgIdKey(mail.id);
    if (key) byKey.set(key, mail);
  }

  // Parent chain by inReplyTo/references among known mails.
  const parentOf = new Map<string, string | undefined>();
  for (const [key, mail] of byKey) {
    const candidates: string[] = [];
    if (mail.inReplyTo) candidates.push(mail.inReplyTo);
    for (let i = mail.references.length - 1; i >= 0; i -= 1) candidates.push(mail.references[i]);
    let parent: string | undefined;
    for (const candidate of candidates) {
      const ckey = normalizeMsgIdKey(candidate);
      if (ckey && ckey !== key && byKey.has(ckey)) {
        parent = ckey;
        break;
      }
    }
    parentOf.set(key, parent);
  }
  const ancestorChain = (key: string): string[] => {
    const out: string[] = [];
    const seen = new Set<string>();
    let cursor = parentOf.get(key);
    while (cursor !== undefined && !seen.has(cursor)) {
      seen.add(cursor);
      out.push(cursor);
      cursor = parentOf.get(cursor);
    }
    return out;
  };

  const groups = new Map<string, SeriesGroup>();
  const seriesKeyById = new Map<string, string>();
  const coverList = [...byKey.values()].filter(mail => mail.isPatch && mail.isCover);
  // Match each patch to a cover letter of the same author & total along its ancestor chain.
  const coverFor = (mail: MailSummary, key: string): MailSummary | undefined => {
    const author = mail.fromEmail.toLowerCase();
    const chain = ancestorChain(key);
    for (const ancestorKey of chain) {
      const ancestor = byKey.get(ancestorKey);
      if (ancestor === undefined) continue;
      if (!ancestor.isPatch || !ancestor.isCover) continue;
      // A reply chain to the cover letter is strong series evidence even when a
      // co-developer posts a part or a subject carries a typo in x/y.
      if (
        mail.patchVersion !== undefined &&
        ancestor.patchVersion !== undefined &&
        mail.patchVersion !== ancestor.patchVersion
      )
        continue;
      return ancestor;
    }
    // Fallback: match by same author + total + index relation in inReplyTo Message-ID naming.
    if (mail.patchTotal !== undefined) {
      const candidates = coverList.filter(cover => cover.fromEmail.toLowerCase() === author
        && cover.patchTotal === mail.patchTotal
        && (cover.patchVersion ?? 1) === (mail.patchVersion ?? 1)
        && (cover.references.includes(mail.id) || mail.references.includes(cover.id)
          || (normalizeMsgIdKey(cover.id).split('-').slice(0, 2).join('-') === normalizeMsgIdKey(mail.id).split('-').slice(0, 2).join('-') && cover.id.slice(0, 24) === mail.id.slice(0, 24))));
      if (candidates.length === 1) return candidates[0];
    }
    return undefined;
  };

  const ensureGroup = (key: string, authorEmail: string, baseTitle: string, total: number | undefined, version: number | undefined, list: string): SeriesGroup => {
    let group = groups.get(key);
    if (group === undefined) {
      group = {
        key,
        authorEmail,
        baseTitle,
        titleKey: normalizeTitle(baseTitle),
        ...(version === undefined ? {} : { version }),
        ...(total === undefined ? {} : { total }),
        rootIds: [],
        parts: [],
        files: [],
        list,
        latestDate: 0,
      };
      groups.set(key, group);
    }
    return group;
  };

  for (const [key, mail] of byKey) {
    if (!mail.isPatch) continue;
    const author = mail.fromEmail.toLowerCase();
    let cover: MailSummary | undefined = mail.isCover ? mail : coverFor(mail, key);
    if (cover === undefined && mail.isCover) cover = mail;
    if (cover !== undefined && !cover.isCover) cover = undefined;
    if (cover !== undefined) {
      const coverKey = normalizeMsgIdKey(cover.id);
      const coverAuthor = cover.fromEmail.toLowerCase();
      const baseTitle = seriesDisplayTitle(cover);
      const version = cover.patchVersion ?? mail.patchVersion;
      const total = cover.patchTotal ?? mail.patchTotal;
      const groupKey = `series:${coverAuthor}|${normalizeTitle(baseTitle)}|v${version ?? 1}`;
      const group = ensureGroup(groupKey, coverAuthor, baseTitle, total, version, cover.list || mail.list);
      if (cover.isCover) group.coverId = cover.id;
      if (!group.parts.some(existing => normalizeMsgIdKey(existing.id) === key)) group.parts.push(mail);
      if (!group.rootIds.includes(coverKey)) group.rootIds.push(coverKey);
      seriesKeyById.set(key, groupKey);
      continue;
    }
    // No cover: keep single patch without series key; multi-part without cover is grouped by author+total+root.
    if (mail.patchTotal !== undefined && mail.patchTotal > 1 && mail.patchIndex !== undefined && mail.patchIndex > 0) {
      const roots = ancestorChain(key);
      const rootKey = roots.length > 0 ? roots[roots.length - 1] : key;
      const anchor = byKey.get(rootKey) ?? mail;
      const baseTitle = seriesDisplayTitle(anchor);
      const groupKey = `series:${author}|${normalizeTitle(baseTitle)}|v${mail.patchVersion ?? 1}|${rootKey}`;
      const group = ensureGroup(groupKey, author, baseTitle, mail.patchTotal, mail.patchVersion, mail.list);
      group.parts.push(mail);
      group.rootIds.push(rootKey);
      seriesKeyById.set(key, groupKey);
      continue;
    }
    seriesKeyById.set(key, '');
  }

  // Finalize groups: sort parts, aggregate files/dates.
  for (const group of groups.values()) {
    group.parts.sort((a, b) => (a.patchIndex ?? 0) - (b.patchIndex ?? 0) || a.date - b.date);
    const files = new Set<string>();
    let latest = 0;
    for (const part of group.parts) {
      for (const file of part.files ?? []) files.add(file);
      if (part.date > latest) latest = part.date;
    }
    group.files = [...files];
    group.latestDate = latest;
  }

  // Conservative revision linking: same author email + same exact normalized title.
  const revisionsByKey = new Map<string, RevisionsView>();
  const groupsByTitle = new Map<string, SeriesGroup[]>();
  for (const group of groups.values()) {
    const key = `${group.authorEmail}|${group.titleKey}|${group.coverId ? 'cover' : group.total ?? ''}`;
    const arr = groupsByTitle.get(key) ?? [];
    arr.push(group);
    groupsByTitle.set(key, arr);
  }
  for (const [metaKey, list] of groupsByTitle) {
    if (list.length < 2) continue;
    const versions = [...list].sort((a, b) => (a.version ?? 1) - (b.version ?? 1) || a.latestDate - b.latestDate);
    const distinctVersions = new Set(versions.map(g => g.version ?? 1));
    if (distinctVersions.size < 2) continue;
    const items: RevisionsView['items'] = [];
    for (const group of versions) {
      const reps = group.parts.filter(part => part.isCover);
      const chosen = reps.length > 0 ? reps : group.parts.slice(0, 1);
      for (const rep of chosen) {
        items.push({
          id: rep.id,
          ...(group.version === undefined ? {} : { version: group.version }),
          subject: truncateText(rep.subject, 240),
          date: rep.date || group.latestDate,
          author: rep.fromName || rep.fromEmail,
          isCover: rep.isCover,
          ...(rep.patchIndex === undefined ? {} : { index: rep.patchIndex }),
          ...(rep.patchTotal === undefined ? {} : { total: rep.patchTotal }),
          source: rep.source,
        });
      }
    }
    items.sort((a, b) => (a.version ?? 1) - (b.version ?? 1) || a.date - b.date);
    const view: RevisionsView = {
      seriesKey: list[0].key,
      baseSubject: list[0].baseTitle,
      items,
      confidence: 'high',
    };
    for (const group of list) revisionsByKey.set(group.key, view);
    void metaKey;
  }

  // Single-patch revisions: same author + exact title; require file overlap when both have files.
  const singlesByTitle = new Map<string, MailSummary[]>();
  for (const [key, mail] of byKey) {
    if (!mail.isPatch || mail.isCover) continue;
    if (seriesKeyById.get(key)) continue;
    if ((mail.patchTotal ?? 1) > 1) continue;
    const titleKey = normalizeTitle(mail.baseSubject || mail.subject);
    const meta = `${mail.fromEmail.toLowerCase()}|${titleKey}`;
    const arr = singlesByTitle.get(meta) ?? [];
    arr.push(mail);
    singlesByTitle.set(meta, arr);
  }
  for (const singles of singlesByTitle.values()) {
    if (singles.length < 2) continue;
    const versions = new Set(singles.map(m => m.patchVersion ?? 1));
    if (versions.size < 2) continue;
    // Only link pairs that share files or both have no diff files.
    const sorted = [...singles].sort((a, b) => (a.patchVersion ?? 1) - (b.patchVersion ?? 1) || a.date - b.date);
    const items: RevisionsView['items'] = sorted.map(mail => ({
      id: mail.id,
      ...(mail.patchVersion === undefined ? {} : { version: mail.patchVersion }),
      subject: truncateText(mail.subject, 240),
      date: mail.date,
      author: mail.fromName || mail.fromEmail,
      isCover: false,
      source: mail.source,
    }));
    const view: RevisionsView = {
      seriesKey: `single:${sha1Hex(`${sorted[0].fromEmail.toLowerCase()}|${normalizeTitle(sorted[0].baseSubject)}`)}`,
      baseSubject: sorted[0].baseSubject || sorted[0].subject,
      items,
      confidence: sorted.every(a => sorted.every(b => a === b || (a.files === undefined || b.files === undefined) || filesOverlap(a.files, b.files) >= 0.5)) ? 'high' : 'medium',
    };
    for (const mail of sorted) revisionsByKey.set(normalizeMsgIdKey(mail.id), view);
  }

  void mailTitleKey;
  return { seriesKeyById, groups, revisionsByKey };
}
