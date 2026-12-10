import {migrateQuery,migrateMailboxFilter} from '../../shared/query-syntax.js';
import type { InboxRow, MailSummary, SavedView } from '../../shared/types.js';

const STORAGE_PREFIX = 'lore-lens/';
const LEGACY_STORAGE_PREFIX = 'kernel-post/';

export function readLocal<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(STORAGE_PREFIX + key) ?? localStorage.getItem(LEGACY_STORAGE_PREFIX + key);
    return value === null ? fallback : (JSON.parse(value) ?? fallback);
  } catch {
    return fallback;
  }
}
export function writeLocal(key: string, value: unknown) {
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
  } catch {
    /* Reading works without persistent storage. */
  }
}

export interface Location {
  compareFrom?: string;
  activityVisit?: number;
  seriesRow?: InboxRow;
  id: string;
  title: string;
}
export interface Bookmark {
  row: InboxRow;
  trail: Location[];
}
export function exportName(
  mail: Pick<MailSummary, 'baseSubject' | 'id' | 'patchVersion' | 'patchIndex'>,
  ext: string,
) {
  const subject =
    (mail.baseSubject || mail.id)
      .replace(/[^\p{L}\p{N}._-]+/gu, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 85) || 'message';
  return (
    [
      subject,
      mail.patchVersion && 'v' + mail.patchVersion,
      mail.patchIndex !== undefined && String(mail.patchIndex).padStart(2, '0'),
    ]
      .filter(Boolean)
      .join('-') +
    '.' +
    ext
  );
}
export function splitFilter(query: string) {
  const fields = { text: query, author: '', type: '', since: '' };
  if (/[()]|\b(?:AND|NOT|OR)\b/.test(query)) return fields;
  const other: string[] = [];
  for (const word of query.match(/(?:[^\s"]+|"[^"]*")+/g) ?? []) {
    const m = /^(author|type|since):(?:"([^"]+)"|([^"\s]+))$/.exec(word);
    if (m) {
      const key = m[1] as 'author' | 'type' | 'since';
      const val = m[2] ?? m[3];
      if (
        !fields[key] &&
        (key === 'author' ||
          (key === 'since'
            ? ['1d', '7d', '30d']
            : ['patch', 'rfc', 'pull', 'discuss', 'bug', 'ci', 'review']
          ).includes(val))
      ) {
        fields[key] = val;
        continue;
      }
    }
    other.push(word);
  }
  fields.text = other.join(' ');
  return fields;
}
export function filterQuery(f: ReturnType<typeof splitFilter>) {
  const terms = [
    f.author.trim() && 'author:"' + f.author.trim().replace(/"/g, '') + '"',
    f.type && 'type:' + f.type,
    f.since && 'since:' + f.since,
  ].filter(Boolean);
  return [terms.length && /\bOR\b/i.test(f.text) ? '(' + f.text + ')' : f.text, ...terms]
    .filter(Boolean)
    .join(' ')
    .trim();
}
export function viewWithScope(v: SavedView): SavedView {
  const view={ ...v, ...readLocal<Partial<SavedView>>('view/' + v.id, {}) };
  return {...view,query:migrateQuery(view.query),readFilter:migrateMailboxFilter(view.readFilter)};
}

export function userViews(views: SavedView[]) {
  return views.filter((view) => !view.builtin).map(viewWithScope);
}
