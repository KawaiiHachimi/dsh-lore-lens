import { normalizeMsgIdKey } from './encoding.js';
export function buildThreadIndex(mails) {
    const byKey = new Map();
    for (const mail of mails) {
        const key = normalizeMsgIdKey(mail.id);
        if (key)
            byKey.set(key, mail);
    }
    const parentOf = new Map();
    // First pass: resolve immediate/last available ancestor.
    for (const [key, mail] of byKey) {
        let parent;
        const candidates = [];
        if (mail.inReplyTo)
            candidates.push(mail.inReplyTo);
        for (let i = mail.references.length - 1; i >= 0; i -= 1)
            candidates.push(mail.references[i]);
        for (const candidate of candidates) {
            const ckey = normalizeMsgIdKey(candidate);
            if (ckey === '' || ckey === key)
                continue;
            if (byKey.has(ckey)) {
                parent = ckey;
                break;
            }
        }
        parentOf.set(key, parent);
    }
    // Break cycles defensively.
    for (const key of parentOf.keys()) {
        const seen = new Set([key]);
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
    const rootOf = new Map();
    const resolveRoot = (key) => {
        if (rootOf.has(key))
            return rootOf.get(key);
        let cursor = key;
        const chain = [];
        while (parentOf.get(cursor) !== undefined && chain.length < 200) {
            chain.push(cursor);
            cursor = parentOf.get(cursor);
        }
        const root = cursor;
        rootOf.set(key, root);
        for (const item of chain)
            rootOf.set(item, root);
        return root;
    };
    for (const key of byKey.keys())
        resolveRoot(key);
    const repliesOf = new Map();
    const childrenOf = new Map();
    for (const key of byKey.keys()) {
        const parent = parentOf.get(key);
        if (parent !== undefined) {
            const list = childrenOf.get(parent) ?? [];
            list.push(key);
            childrenOf.set(parent, list);
        }
    }
    // Recompute cleanly: replies for a root equals descendants count - 1; per node child count is enough for display.
    const descendants = new Map();
    const countDescendants = (key, guard = 0) => {
        if (descendants.has(key))
            return descendants.get(key);
        if (guard > 200)
            return 0;
        let total = 0;
        for (const child of childrenOf.get(key) ?? []) {
            total += 1 + countDescendants(child, guard + 1);
        }
        descendants.set(key, total);
        return total;
    };
    for (const key of byKey.keys())
        countDescendants(key);
    return { parentOf, rootOf, repliesOf: descendants, childrenOf, byKey };
}
export function buildThreadView(mails, targetId, options = {}) {
    const index = Array.isArray(mails) ? buildThreadIndex(mails) : mails;
    const targetKey = normalizeMsgIdKey(targetId);
    if (!index.byKey.has(targetKey))
        return undefined;
    const rootKey = index.rootOf.get(targetKey) ?? targetKey;
    const visited = new Set();
    const flat = [];
    const build = (key, parentId) => {
        if (visited.has(key))
            return undefined;
        visited.add(key);
        const summary = index.byKey.get(key);
        if (summary === undefined)
            return undefined;
        const childKeys = [...(index.childrenOf.get(key) ?? [])].sort((a, b) => {
            const sa = index.byKey.get(a);
            const sb = index.byKey.get(b);
            return sa.date - sb.date;
        });
        const children = [];
        for (const childKey of childKeys) {
            const child = build(childKey, key);
            if (child !== undefined)
                children.push(child);
        }
        const node = {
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
    if (rootNode === undefined)
        return undefined;
    // Flatten pre-order for easier list rendering on the client, preserving tree via children.
    const walk = (node) => {
        flat.push(node);
        for (const child of node.children)
            walk(child);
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
export function threadRootId(mails, id) {
    const index = buildThreadIndex(mails);
    const key = normalizeMsgIdKey(id);
    const rootKey = index.rootOf.get(key) ?? key;
    return index.byKey.get(rootKey)?.id ?? id;
}
