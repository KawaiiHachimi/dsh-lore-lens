/** Thread construction from Message-ID, In-Reply-To and References. */
import type { MailSummary, ThreadNode, ThreadView } from '../../shared/types.js';
import { normalizeMsgIdKey } from './encoding.js';

interface ThreadBuildResult {
  parentOf: Map<string, string | undefined>;
  rootOf: Map<string, string>;
  repliesOf: Map<string, number>;
  childrenOf: Map<string, string[]>;
  byKey: Map<string, MailSummary>;
}

export function buildThreadIndex(mails: MailSummary[]): ThreadBuildResult {
  const byKey = new Map<string, MailSummary>();
  for (const mail of mails) {
    const key = normalizeMsgIdKey(mail.id);
    if (key) byKey.set(key, mail);
  }
  const parentOf = new Map<string, string | undefined>();
  // First pass: resolve immediate/last available ancestor.
  for (const [key, mail] of byKey) {
    let parent: string | undefined;
    const candidates: string[] = [];
    if (mail.inReplyTo) candidates.push(mail.inReplyTo);
    for (let i = mail.references.length - 1; i >= 0; i -= 1) candidates.push(mail.references[i]);
    for (const candidate of candidates) {
      const ckey = normalizeMsgIdKey(candidate);
      if (ckey === '' || ckey === key) continue;
      if (byKey.has(ckey)) {
        parent = ckey;
        break;
      }
    }
    parentOf.set(key, parent);
  }
  // Break cycles defensively.
  for (const key of parentOf.keys()) {
    const seen = new Set<string>([key]);
    let cursor = parentOf.get(key);
    while (cursor !== undefined) {
      if (seen.has(cursor)) {
        parentOf.set(key, undefined);
        break;
      }
      seen.add(cursor);
      cursor = parentOf.get(cursor);
    }
  }
  const rootOf = new Map<string, string>();
  const resolveRoot = (key: string): string => {
    if (rootOf.has(key)) return rootOf.get(key)!;
    let cursor = key;
    const chain: string[] = [];
    while (parentOf.get(cursor) !== undefined && chain.length < 200) {
      chain.push(cursor);
      cursor = parentOf.get(cursor)!;
    }
    const root = cursor;
    rootOf.set(key, root);
    for (const item of chain) rootOf.set(item, root);
    return root;
  };
  for (const key of byKey.keys()) resolveRoot(key);

  const repliesOf = new Map<string, number>();
  const childrenOf = new Map<string, string[]>();
  for (const key of byKey.keys()) {
    const parent = parentOf.get(key);
    if (parent !== undefined) {
      const list = childrenOf.get(parent) ?? [];
      list.push(key);
      childrenOf.set(parent, list);
    }
  }
  // Recompute cleanly: replies for a root equals descendants count - 1; per node child count is enough for display.
  const descendants = new Map<string, number>();
  const countDescendants = (key: string, guard = 0): number => {
    if (descendants.has(key)) return descendants.get(key)!;
    if (guard > 200) return 0;
    let total = 0;
    for (const child of childrenOf.get(key) ?? []) {
      total += 1 + countDescendants(child, guard + 1);
    }
    descendants.set(key, total);
    return total;
  };
  for (const key of byKey.keys()) countDescendants(key);
  return { parentOf, rootOf, repliesOf: descendants, childrenOf, byKey };
}

export interface ThreadEntry extends MailSummary {
  depth?: number;
}

export function buildThreadView(mails: MailSummary[] | ThreadBuildResult, targetId: string, options: { fetchedIds?: Set<string>; source?: ThreadView['source']; hasMoreRemote?: boolean } = {}): ThreadView | undefined {
  const index = Array.isArray(mails) ? buildThreadIndex(mails) : mails;
  const targetKey = normalizeMsgIdKey(targetId);
  if (!index.byKey.has(targetKey)) return undefined;
  const rootKey = index.rootOf.get(targetKey) ?? targetKey;
  const visited = new Set<string>();
  const flat: ThreadNode[] = [];
  const build = (key: string, parentId?: string): ThreadNode | undefined => {
    if (visited.has(key)) return undefined;
    visited.add(key);
    const summary = index.byKey.get(key);
    if (summary === undefined) return undefined;
    const childKeys = [...(index.childrenOf.get(key) ?? [])].sort((a, b) => {
      const sa = index.byKey.get(a)!;
      const sb = index.byKey.get(b)!;
      return sa.date - sb.date;
    });
    const children: ThreadNode[] = [];
    for (const childKey of childKeys) {
      const child = build(childKey, key);
      if (child !== undefined) children.push(child);
    }
    const node: ThreadNode = {
      id: summary.id,
      ...(parentId === undefined ? {} : { parentId: index.byKey.get(parentId)?.id }),
      children,
      summary,
      fetched: options.fetchedIds?.has(key) ?? summary.fetched ?? false,
      ...(summary.excerpt === undefined ? {} : { excerpt: summary.excerpt }),
      isRoot: key === rootKey,
    };
    return node;
  };
  const rootNode = build(rootKey);
  if (rootNode === undefined) return undefined;
  // Flatten pre-order for easier list rendering on the client, preserving tree via children.
  const walk = (node: ThreadNode) => {
    flat.push(node);
    for (const child of node.children) walk(child);
  };
  walk(rootNode);
  return {
    rootId: index.byKey.get(rootKey)?.id ?? targetId,
    flat,
    count: flat.length,
    source: options.source ?? 'local',
    ...(options.hasMoreRemote ? { hasMoreRemote: true } : {}),
  };
}

export function threadRootId(mails: MailSummary[], id: string): string {
  const index = buildThreadIndex(mails);
  const key = normalizeMsgIdKey(id);
  const rootKey = index.rootOf.get(key) ?? key;
  return index.byKey.get(rootKey)?.id ?? id;
}
