/** lore.kernel.org public-inbox HTTP provider (Atom feeds, raw mail, thread mbox). */
import { gunzipSync } from 'node:zlib';
import { parseDateHeader, decodeXmlEntities, extractReferencesHeader, htmlToText, normalizeMessageId, parseLoreHref, encodeMsgIdPath, truncateText, decodeEncodedWords } from '../mail/encoding.js';
import { parseSubject } from '../mail/subject.js';
import { parseDiffstatSummary } from '../../shared/patch.js';
import { fetchWithPolicy, RateLimiter } from './http.js';
import { ProviderError } from './types.js';
const CAPABILITIES = {
    recent: true,
    olderPaging: true,
    rawMail: true,
    fullThread: true,
    remoteSearch: true,
    incremental: true,
    crossListMessageId: true,
};
const DAY_MS = 86_400_000;
const WINDOW_DAYS = 7;
function decodeAtomText(raw) {
    return decodeXmlEntities(raw.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
}
function firstAttr(tag, name) {
    const double = new RegExp(`\\b${name}\\s*=\\s*"([^"]*)"`, 'i').exec(tag);
    if (double !== null)
        return decodeXmlEntities(double[1]);
    const single = new RegExp(`\\b${name}\\s*=\\s*'([^']*)'`, 'i').exec(tag);
    if (single !== null)
        return decodeXmlEntities(single[1]);
    return undefined;
}
/** Parse public-inbox Atom feed entries into light MailSummary records. */
export function parseAtomEntries(xml, listFallback, source = 'lore-http') {
    const summaries = [];
    const entryRe = /<(?:[A-Za-z0-9_]+:)?entry\b[^>]*>([\s\S]*?)<\/(?:[A-Za-z0-9_]+:)?entry>/g;
    let match;
    let count = 0;
    while ((match = entryRe.exec(xml)) !== null && count < 250) {
        const block = match[1];
        const titleMatch = /<(?:[A-Za-z0-9_]+:)?title\b[^>]*>([\s\S]*?)<\/(?:[A-Za-z0-9_]+:)?title>/.exec(block);
        const title = titleMatch === null ? '' : decodeEncodedWords(decodeAtomText(titleMatch[1]));
        const authorBlock = /<(?:[A-Za-z0-9_]+:)?author\b[^>]*>([\s\S]*?)<\/(?:[A-Za-z0-9_]+:)?author>/.exec(block)?.[1] ?? '';
        const authorName = /<(?:[A-Za-z0-9_]+:)?name\b[^>]*>([\s\S]*?)<\/(?:[A-Za-z0-9_]+:)?name>/.exec(authorBlock)?.[1];
        const authorEmail = /<(?:[A-Za-z0-9_]+:)?email\b[^>]*>([\s\S]*?)<\/(?:[A-Za-z0-9_]+:)?email>/.exec(authorBlock)?.[1];
        const updated = /<(?:[A-Za-z0-9_]+:)?(?:updated|published)\b[^>]*>([\s\S]*?)<\/(?:[A-Za-z0-9_]+:)?(?:updated|published)>/.exec(block)?.[1] ?? '';
        // Find the best entry link: prefer rel=alternate or type=text/html.
        let bestHref = '';
        const linkRe = /<(?:[A-Za-z0-9_]+:)?link\b([^>]*?)(?:\/>|>)/g;
        let linkMatch;
        while ((linkMatch = linkRe.exec(block)) !== null) {
            const attrs = linkMatch[1];
            const href = firstAttr(attrs, 'href');
            if (!href)
                continue;
            const rel = firstAttr(attrs, 'rel') ?? '';
            const type = firstAttr(attrs, 'type') ?? '';
            if (rel === 'self')
                continue;
            if (bestHref === '' || rel === 'alternate' || type.includes('html'))
                bestHref = href;
        }
        if (bestHref === '')
            continue;
        const parsedLink = parseLoreHref(bestHref);
        if (parsedLink === undefined)
            continue;
        // Ignore non-message shortcuts like list info pages.
        if (parsedLink.id.length < 3)
            continue;
        const inReplyTag = /<(?:[A-Za-z0-9_]+:)?in-reply-to\b[^>]*>/.exec(block)?.[0]
            ?? new RegExp(`<(?:[A-Za-z0-9_]+:)?in-reply-to\\b[^>]*\\/>`, 'i').exec(block)?.[0]
            ?? '';
        const replyHref = inReplyTag === '' ? undefined : firstAttr(inReplyTag, 'href');
        const inReplyTo = replyHref === undefined ? undefined : parseLoreHref(replyHref)?.id;
        const contentMatch = /<(?:[A-Za-z0-9_]+:)?content\b[^>]*>([\s\S]*?)<\/(?:[A-Za-z0-9_]+:)?content>/.exec(block);
        let excerpt = '';
        let contentText = '';
        if (contentMatch !== null) {
            const html = decodeXmlEntities(contentMatch[1].replace(/<[^>]+>/g, ' '));
            const text = htmlToText(`<div>${html}</div>`);
            excerpt = truncateText(text.replace(/\s+/g, ' ').trim(), 300);
            const pre = /<pre\b[^>]*>([\s\S]*?)<\/pre>/i.exec(contentMatch[1])?.[1] ?? contentMatch[1];
            contentText = decodeXmlEntities(pre.replace(/<[^>]+>/g, ''));
        }
        const email = decodeEncodedWords((authorEmail ?? '').trim());
        const name = decodeEncodedWords(decodeAtomText(authorName ?? '')) || email;
        const date = parseDateHeader(decodeAtomText(updated));
        const subject = parseSubject(title, email, name);
        const list = parsedLink.list === 'all' ? listFallback : parsedLink.list || listFallback;
        let files = [];
        let diffstat;
        if (subject.isPatch && contentText !== '') {
            diffstat = parseDiffstatSummary(contentText);
            const seenFiles = new Set();
            for (const line of contentText.split('\n')) {
                if (!line.startsWith('diff --git a/'))
                    continue;
                const body = line.slice('diff --git '.length);
                const split = body.lastIndexOf(' b/');
                if (split <= 2)
                    continue;
                const path = body.slice(split + 3).trim();
                if (path !== '')
                    seenFiles.add(path);
            }
            files = [...seenFiles].slice(0, 40);
        }
        const references = inReplyTo === undefined ? [] : [inReplyTo];
        summaries.push({
            id: parsedLink.id,
            list,
            subject: subject.subject,
            baseSubject: subject.baseSubject,
            fromName: name,
            fromEmail: email,
            date,
            ...(inReplyTo === undefined ? {} : { inReplyTo }),
            references,
            source,
            type: subject.type,
            isPatch: subject.isPatch,
            isCover: subject.isCover,
            ...(subject.patchVersion === undefined ? {} : { patchVersion: subject.patchVersion }),
            ...(subject.patchIndex === undefined ? {} : { patchIndex: subject.patchIndex }),
            ...(subject.patchTotal === undefined ? {} : { patchTotal: subject.patchTotal }),
            ...(files.length > 0 ? { files } : {}),
            ...(diffstat === undefined ? {} : { additions: diffstat.additions, deletions: diffstat.deletions }),
            isBot: subject.isBot,
            ...(excerpt === '' ? {} : { excerpt }),
            fetched: false,
        });
        count += 1;
    }
    return summaries;
}
function parseOlderCursor(cursor) {
    if (cursor) {
        try {
            const parsed = JSON.parse(cursor);
            if (typeof parsed.end === 'number' && Number.isFinite(parsed.end)) {
                return { end: parsed.end, offset: typeof parsed.offset === 'number' && parsed.offset >= 0 ? parsed.offset : 0 };
            }
        }
        catch {
            // fall through to default
        }
    }
    return { end: Date.now(), offset: 0 };
}
function dateParam(ms) {
    const d = new Date(ms);
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}
export class LoreHttpProvider {
    id = 'lore-http';
    name = 'Lore HTTP (public-inbox)';
    capabilities = CAPABILITIES;
    baseUrl;
    client;
    limiter;
    defaultList;
    constructor(config) {
        this.baseUrl = (config.baseUrl || 'https://lore.kernel.org').replace(/\/+$/, '');
        this.client = {
            userAgent: config.userAgent,
            timeoutMs: config.timeoutMs,
            minIntervalMs: config.minIntervalMs,
            maxRetries: config.maxRetries,
        };
        this.limiter = new RateLimiter(config.minIntervalMs);
        this.defaultList = config.defaultList ?? 'linux-block';
    }
    listPath(list) {
        return encodeURIComponent(list.trim() || this.defaultList);
    }
    async recent(list, options, signal) {
        const url = `${this.baseUrl}/${this.listPath(list)}/new.atom`;
        const response = await fetchWithPolicy(url, this.id, this.client, this.limiter, { accept: 'application/atom+xml, text/xml, */*', signal });
        const text = response.buffer.toString('utf8');
        if (!text.includes('<feed') && !text.includes('<entry')) {
            throw new ProviderError(this.id, 'parse', `Lore HTTP returned an unexpected feed for ${list} (${response.headers.get('content-type') ?? 'unknown type'})`);
        }
        const entries = parseAtomEntries(text, list, this.id);
        const limit = Math.max(1, Math.min(options.limit ?? 25, 250));
        return entries.slice(0, limit);
    }
    async older(list, cursor, limit, signal) {
        let state = parseOlderCursor(cursor);
        const items = [];
        const seen = new Set();
        let done = false;
        const maxFetches = 3;
        for (let iter = 0; iter < maxFetches; iter += 1) {
            if (signal?.aborted)
                throw new ProviderError(this.id, 'aborted', 'aborted');
            const windowStart = state.end - WINDOW_DAYS * DAY_MS;
            if (state.end <= Date.UTC(1995, 0, 1)) {
                done = true;
                break;
            }
            const query = `d:${dateParam(windowStart)}..${dateParam(state.end)}`;
            const url = `${this.baseUrl}/${this.listPath(list)}/?q=${encodeURIComponent(query)}&x=A&o=${state.offset}`;
            const response = await fetchWithPolicy(url, this.id, this.client, this.limiter, { accept: 'application/atom+xml, text/xml, */*', signal });
            const text = response.buffer.toString('utf8');
            if (!text.includes('<feed') && !text.includes('<entry')) {
                throw new ProviderError(this.id, 'parse', `Lore HTTP search feed was not Atom for ${list}`);
            }
            const entries = parseAtomEntries(text, list, this.id);
            for (const entry of entries) {
                if (seen.has(entry.id))
                    continue;
                seen.add(entry.id);
                items.push(entry);
            }
            if (entries.length >= 200) {
                state = { end: state.end, offset: state.offset + entries.length };
            }
            else {
                state = { end: windowStart, offset: 0 };
            }
            if (items.length >= limit)
                break;
            if (state.end <= Date.UTC(1995, 0, 1)) {
                done = true;
                break;
            }
        }
        if (state.end <= Date.UTC(1995, 0, 1))
            done = true;
        return {
            items,
            ...(done ? {} : { cursor: JSON.stringify(state) }),
            done,
        };
    }
    async fetchRaw(list, id, signal) {
        const encoded = encodeMsgIdPath(id);
        const urls = [
            `${this.baseUrl}/all/${encoded}/raw`,
            `${this.baseUrl}/${this.listPath(list)}/${encoded}/raw`,
        ];
        let lastError;
        for (const url of urls) {
            try {
                const response = await fetchWithPolicy(url, this.id, this.client, this.limiter, { accept: 'text/plain, message/rfc822, */*', signal });
                const contentType = (response.headers.get('content-type') ?? '').toLowerCase();
                if (contentType.includes('text/html')) {
                    const head = response.buffer.subarray(0, 500).toString('utf8').trim().toLowerCase();
                    if (head.startsWith('<!doctype') || head.startsWith('<html')) {
                        throw new ProviderError(this.id, 'parse', 'Archive returned an HTML page instead of raw mail');
                    }
                }
                return { bytes: response.buffer, sourceUrl: url };
            }
            catch (error) {
                lastError = error;
                if (error instanceof ProviderError && (error.kind === 'not_found' || (error.kind === 'forbidden' && url.includes('/all/'))))
                    continue;
                throw error;
            }
        }
        throw lastError instanceof ProviderError ? lastError : new ProviderError(this.id, 'not_found', `Raw mail not found: ${id}`);
    }
    async fetchThread(list, id, signal) {
        const url = `${this.baseUrl}/${this.listPath(list)}/${encodeMsgIdPath(id)}/t.mbox.gz`;
        const response = await fetchWithPolicy(url, this.id, this.client, this.limiter, { accept: 'application/gzip, */*', signal });
        const bytes = response.buffer;
        if (bytes.length > 20 * 1024 * 1024) {
            throw new ProviderError(this.id, 'http', 'Thread archive is larger than 20 MiB; not downloaded');
        }
        if (bytes.length >= 2 && bytes[0] === 0x1f && bytes[1] === 0x8b) {
            try {
                return gunzipSync(bytes);
            }
            catch (error) {
                throw new ProviderError(this.id, 'parse', 'Failed to decompress thread mbox.gz', { cause: error });
            }
        }
        const text = bytes.subarray(0, 200).toString('utf8').trim().toLowerCase();
        if (text.startsWith('<!doctype') || text.startsWith('<html')) {
            throw new ProviderError(this.id, 'parse', 'Thread endpoint returned HTML instead of mbox');
        }
        return bytes;
    }
    async search(list, translatedQuery, options, signal) {
        const offset = Math.max(0, options.offset ?? 0);
        const url = `${this.baseUrl}/${this.listPath(list)}/?q=${encodeURIComponent(translatedQuery)}&x=A${offset > 0 ? `&o=${offset}` : ''}`;
        const response = await fetchWithPolicy(url, this.id, this.client, this.limiter, { accept: 'application/atom+xml, text/xml, */*', signal });
        const text = response.buffer.toString('utf8');
        if (!text.includes('<feed') && !text.includes('<entry')) {
            throw new ProviderError(this.id, 'parse', 'Remote search did not return an Atom feed');
        }
        const items = parseAtomEntries(text, list, this.id);
        const limit = options.limit ?? 100;
        const trimmed = items.slice(0, limit);
        const nextOffset = items.length > trimmed.length || items.length >= 200 ? offset + trimmed.length : undefined;
        return { items: trimmed, ...(nextOffset === undefined ? {} : { nextOffset }), translatedQuery };
    }
    async probe(signal) {
        const started = Date.now();
        const list = this.defaultList;
        const url = `${this.baseUrl}/${this.listPath(list)}/new.atom`;
        try {
            const items = await this.recent(list, { limit: 3 }, signal);
            return {
                providerId: this.id,
                ok: true,
                latencyMs: Date.now() - started,
                message: `Connected to ${new URL(this.baseUrl).host}; Atom feed for ${list} returned ${items.length} entries.`,
                kind: 'ok',
                capabilities: CAPABILITIES,
                testedUrl: url,
            };
        }
        catch (error) {
            const latencyMs = Date.now() - started;
            if (error instanceof ProviderError) {
                const kindMap = {
                    anubis: 'anubis', rate_limited: 'rate-limited', forbidden: 'forbidden',
                    network: 'network', timeout: 'timeout', not_found: 'error', unsupported: 'unsupported',
                };
                return {
                    providerId: this.id,
                    ok: false,
                    latencyMs,
                    message: error.message,
                    kind: kindMap[error.kind] ?? 'error',
                    detail: error.status === undefined ? undefined : `HTTP ${error.status}`,
                    capabilities: CAPABILITIES,
                    testedUrl: url,
                };
            }
            return {
                providerId: this.id,
                ok: false,
                latencyMs,
                message: error instanceof Error ? error.message : String(error),
                kind: 'error',
                capabilities: CAPABILITIES,
                testedUrl: url,
            };
        }
    }
    dispose() {
        // HTTP provider is stateless apart from its limiter.
    }
}
export function parseAtomForTests(xml, list) {
    return parseAtomEntries(xml, list, 'lore-http');
}
void normalizeMessageId;
void extractReferencesHeader;
