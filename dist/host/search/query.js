import { normalizeMsgIdKey } from '../mail/encoding.js';
import { parseQuery } from '../../shared/query-syntax.js';
export { parseQuery };
function parseDurationMs(value) {
    const m = /^(\d+)\s*(m|min|h|d|w|mo|y)?$/i.exec(value.trim());
    if (m === null)
        return undefined;
    const n = Number(m[1]);
    const unit = (m[2] ?? 'd').toLowerCase();
    const map = {
        m: 60_000, min: 60_000, h: 3_600_000, d: 86_400_000, w: 7 * 86_400_000,
        mo: 30 * 86_400_000, y: 365 * 86_400_000,
    };
    return n * (map[unit] ?? 86_400_000);
}
function parseDateBoundary(value) {
    const trimmed = value.trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
        const ms = Date.parse(`${trimmed}T00:00:00Z`);
        return Number.isFinite(ms) ? ms : undefined;
    }
    if (/^\d{4}-\d{2}-\d{2}T/.test(trimmed)) {
        const ms = Date.parse(trimmed);
        return Number.isFinite(ms) ? ms : undefined;
    }
    const duration = parseDurationMs(trimmed);
    if (duration !== undefined)
        return Date.now() - duration;
    return undefined;
}
function wildcardMatch(candidate, pattern) {
    if (!pattern.includes('*') && !pattern.includes('?')) {
        return candidate.toLowerCase() === pattern.toLowerCase() || candidate.toLowerCase().includes(pattern.toLowerCase());
    }
    const escaped = pattern.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.');
    return new RegExp(`^${escaped}$`, 'i').test(candidate);
}
function summaryHaystack(summary, ctx) {
    const parts = [
        summary.subject,
        summary.baseSubject,
        summary.fromName,
        summary.fromEmail,
        summary.excerpt ?? '',
        summary.searchText ?? '',
        ...(summary.files ?? []),
        summary.list,
        summary.id,
    ];
    if (ctx.bodyFor !== undefined && summary.fetched) {
        const body = ctx.bodyFor(summary);
        if (body)
            parts.push(body.slice(0, 20_000));
    }
    return parts.join('\n').toLowerCase();
}
function matchTerm(node, summary, ctx) {
    const key = node.key?.toLowerCase();
    const value = node.value;
    const lower = value.toLowerCase();
    if (!key) {
        return summaryHaystack(summary, ctx).includes(lower);
    }
    switch (key) {
        case 'list':
        case 'l':
            return value.split(',').some(part => wildcardMatch(summary.list, part.trim()));
        case 'type':
        case 't': {
            const wanted = lower.replace(/^patch$/, 'patch');
            if (wanted === 'patch')
                return summary.isPatch || summary.type === 'patch' || summary.type === 'rfc';
            if (wanted === 'rfc')
                return summary.type === 'rfc';
            if (wanted === 'pull' || wanted === 'pull-request')
                return summary.type === 'pull';
            if (wanted === 'bug' || wanted === 'bug-report')
                return summary.type === 'bug';
            if (wanted === 'ci' || wanted === 'bot')
                return summary.type === 'ci' || summary.isBot === true;
            if (wanted === 'review')
                return summary.type === 'review';
            if (wanted === 'discuss' || wanted === 'discussion')
                return summary.type === 'discuss';
            if (wanted === 'cover')
                return summary.isCover;
            return summary.type === wanted;
        }
        case 'author':
        case 'from':
        case 'f': {
            const hay = `${summary.fromName} ${summary.fromEmail}`.toLowerCase();
            return wildcardMatch(hay, lower) || hay.includes(lower);
        }
        case 'to': {
            return (summary.to ?? []).join(' ').toLowerCase().includes(lower);
        }
        case 'subject':
        case 's':
            return summary.subject.toLowerCase().includes(lower);
        case 'body':
        case 'b':
        case 'text':
        case 'keyword': {
            const body = ctx.bodyFor?.(summary);
            if (body !== undefined)
                return body.toLowerCase().includes(lower) || summary.subject.toLowerCase().includes(lower);
            return (summary.searchText ?? '').toLowerCase().includes(lower) || summary.excerpt?.toLowerCase().includes(lower) === true || summary.subject.toLowerCase().includes(lower);
        }
        case 'path':
        case 'file':
        case 'files': {
            if (summary.files === undefined)
                return ctx.remoteMode === true;
            return summary.files.some(file => file.toLowerCase().includes(lower));
        }
        case 'since':
        case 'after': {
            const since = parseDateBoundary(value);
            if (since === undefined)
                return true;
            return summary.date >= since;
        }
        case 'until':
        case 'before': {
            const until = parseDateBoundary(value);
            if (until === undefined)
                return true;
            return summary.date <= until;
        }
        case 'is': {
            switch (lower) {
                case 'favorite':
                case 'starred': return ctx.isFavorite(summary.id);
                case 'read': return ctx.isRead?.(summary.id) === true;
                case 'unread': return ctx.isRead?.(summary.id) !== true;
                case 'bot':
                case 'ci': return summary.isBot === true || summary.type === 'ci';
                case 'patch': return summary.isPatch || summary.type === 'patch' || summary.type === 'rfc';
                case 'cover': return summary.isCover;
                case 'reply':
                case 'reply-to': return Boolean(summary.inReplyTo);
                default: return false;
            }
        }
        case 'version':
        case 'v': {
            const n = Number(lower.replace(/^v/, ''));
            return Number.isFinite(n) ? summary.patchVersion === n : false;
        }
        case 'id':
        case 'msgid':
        case 'message-id':
            return normalizeMsgIdKey(summary.id).includes(normalizeMsgIdKey(lower));
        case 'series':
            return (summary.seriesKey ?? '').toLowerCase().includes(lower);
        case 'has': {
            if (lower === 'diff' || lower === 'patch')
                return summary.isPatch || summary.hasDiff === true;
            if (lower === 'files')
                return (summary.files ?? []).length > 0;
            if (lower === 'reply' || lower === 'replies')
                return Boolean(summary.inReplyTo);
            return false;
        }
        default:
            // Unknown key: treat the whole key:value as free text.
            return summaryHaystack(summary, ctx).includes(`${key}:${lower}`) || summaryHaystack(summary, ctx).includes(lower);
    }
}
export function evaluateQuery(node, summary, ctx) {
    if (node === undefined)
        return true;
    switch (node.kind) {
        case 'term': return matchTerm(node, summary, ctx);
        case 'and': return node.children.every(child => evaluateQuery(child, summary, ctx));
        case 'or': return node.children.some(child => evaluateQuery(child, summary, ctx));
        case 'not': return !evaluateQuery(node.child, summary, ctx);
    }
}
export function collectListFilters(node) {
    const lists = [];
    const visit = (n, negated) => {
        if (n.kind === 'term') {
            if (!negated && (n.key?.toLowerCase() === 'list' || n.key?.toLowerCase() === 'l')) {
                for (const part of n.value.split(',')) {
                    const trimmed = part.trim();
                    if (trimmed && !trimmed.includes('*') && !trimmed.includes('?'))
                        lists.push(trimmed);
                }
            }
            return;
        }
        if (n.kind === 'not')
            visit(n.child, !negated);
        else if (n.kind === 'and' || n.kind === 'or')
            for (const child of n.children)
                visit(child, negated);
    };
    if (node)
        visit(node, false);
    return [...new Set(lists)];
}
/** Translate the supported subset into a public-inbox lore search query. */
export function translateForLore(node) {
    if (node === undefined)
        return '';
    const parts = [];
    const quote = (text) => (/[\s"]/.test(text) ? `"${text.replace(/"/g, ' ')}"` : text);
    const translateTerm = (term) => {
        const key = term.key?.toLowerCase();
        const value = term.value;
        if (!key)
            return quote(value);
        if (['list', 'l', 'type', 't', 'path', 'file', 'files', 'is', 'has', 'version', 'v', 'series', 'id', 'msgid', 'message-id', 'to'].includes(key))
            return '';
        if (key === 'author' || key === 'from' || key === 'f')
            return `f:${quote(value)}`;
        if (key === 'subject' || key === 's')
            return `s:${quote(value)}`;
        if (key === 'body' || key === 'b' || key === 'text' || key === 'keyword')
            return value; // public-inbox free text
        if (key === 'since' || key === 'after') {
            const duration = parseDurationMs(value);
            if (duration !== undefined) {
                const days = Math.max(1, Math.ceil(duration / 86_400_000));
                return `d:${days}.days`;
            }
            return `d:${value}..`;
        }
        if (key === 'until' || key === 'before') {
            const duration = parseDurationMs(value);
            if (duration !== undefined) {
                const days = Math.max(1, Math.ceil(duration / 86_400_000));
                return `d:${days}.days..`;
            }
            return `d:..${value}`;
        }
        return quote(value);
    };
    const visit = (n, negated) => {
        if (n.kind === 'term') {
            const translated = translateTerm(n);
            if (translated === '')
                return '';
            return negated ? `-${translated}` : translated;
        }
        if (n.kind === 'not')
            return visit(n.child, !negated);
        if (n.kind === 'and') {
            return n.children.map(child => visit(child, negated)).filter(Boolean).join(' ');
        }
        return n.children.map(child => visit(child, negated)).filter(Boolean).join(' OR ');
    };
    const result = visit(node, false);
    if (result === '')
        parts.push('');
    return parts.length > 0 ? parts.join(' ') : result.trim();
}
export function hasRemoteSupportedTerms(node) {
    if (node === undefined)
        return true;
    if (node.kind === 'term') {
        if (node.key?.toLowerCase() === 'is' && /^(unread|read)$/i.test(node.value))
            return false;
        return node.value.trim() !== '';
    }
    if (node.kind === 'not')
        return hasRemoteSupportedTerms(node.child);
    return node.children.some(hasRemoteSupportedTerms);
}
export function queryUsesBodySearch(node) {
    if (node === undefined)
        return false;
    if (node.kind === 'term')
        return node.key === undefined || ['body', 'b', 'text', 'keyword'].includes(node.key.toLowerCase());
    if (node.kind === 'not')
        return queryUsesBodySearch(node.child);
    return node.children.some(queryUsesBodySearch);
}
