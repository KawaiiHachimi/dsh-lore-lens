import { parsePatch } from './patch.js';
import { parseDiffstatSummary } from '../../shared/patch.js';
import { parseSubject } from './subject.js';
import { decodeBase64Bytes, decodeBytes, decodeEncodedWords, decodeQuotedPrintable, htmlToText, normalizeMessageId, parseAddressList, parseDateHeader, parseSingleAddress, extractReferencesHeader, sha1Hex, truncateText, } from './encoding.js';
function parseContentTypeHeader(value) {
    if (!value)
        return { type: 'text/plain', params: {} };
    const parts = [];
    let current = '';
    let inQuote = false;
    for (let i = 0; i < value.length; i += 1) {
        const ch = value[i];
        if (ch === '"') {
            inQuote = !inQuote;
            current += ch;
            continue;
        }
        if (ch === ';' && !inQuote) {
            parts.push(current);
            current = '';
            continue;
        }
        current += ch;
    }
    parts.push(current);
    const type = (parts.shift() ?? '').trim().toLowerCase() || 'text/plain';
    const params = {};
    for (const part of parts) {
        const eq = part.indexOf('=');
        if (eq < 0)
            continue;
        const key = part.slice(0, eq).trim().toLowerCase();
        let val = part.slice(eq + 1).trim();
        if (val.startsWith('"') && val.endsWith('"'))
            val = val.slice(1, -1).replace(/\\(.)/g, '$1');
        if (key)
            params[key] = decodeEncodedWords(val);
    }
    return { type, params };
}
function headerValue(headers, name) {
    const lower = name.toLowerCase();
    for (const header of headers) {
        if (header.name.toLowerCase() === lower)
            return header.value;
    }
    return undefined;
}
function headerValues(headers, name) {
    const lower = name.toLowerCase();
    return headers.filter(header => header.name.toLowerCase() === lower).map(header => header.value);
}
function parseHeaderBlock(block) {
    const headers = [];
    const lines = block.split('\n');
    let current;
    for (const rawLine of lines) {
        const line = rawLine.replace(/\r$/, '');
        if (line === '')
            continue;
        if (/^[ \t]/.test(line) && current !== undefined) {
            current.value += ` ${line.trim()}`;
            continue;
        }
        const colon = line.indexOf(':');
        if (colon <= 0)
            continue;
        if (current !== undefined)
            headers.push({ name: current.name, value: decodeHeaderValue(current.value) });
        current = { name: line.slice(0, colon).trim(), value: line.slice(colon + 1).trim() };
    }
    if (current !== undefined)
        headers.push({ name: current.name, value: decodeHeaderValue(current.value) });
    return headers;
}
function decodeHeaderValue(value) {
    // Raw header text may already be UTF-8; only RFC2047 needs decoding here.
    return decodeEncodedWords(value.replace(/\s+/g, ' ').trim());
}
function splitHeaderBody(text) {
    const match = /\r?\n\r?\n/.exec(text);
    if (match === null) {
        const single = /\r?\n/.exec(text);
        if (single !== null && /^[A-Za-z0-9-]+:/.test(text)) {
            return { headerText: text, bodyText: '', rawSepLength: 0 };
        }
        return { headerText: '', bodyText: text, rawSepLength: 0 };
    }
    const index = match.index;
    return {
        headerText: text.slice(0, index),
        bodyText: text.slice(index + match[0].length),
        rawSepLength: match[0].length,
    };
}
function splitRawMessage(buffer, format) {
    // Convert to latin1 string so byte offsets map 1:1.
    let raw = buffer.toString('latin1');
    const isMbox = format === 'mbox' || (format === 'auto' && /^From [^\n]*\n/.test(raw) && !/^From:\s/im.test(raw.slice(0, 80)));
    if (isMbox && raw.startsWith('From ')) {
        const nl = raw.indexOf('\n');
        if (nl >= 0)
            raw = raw.slice(nl + 1);
    }
    const working = Buffer.from(raw, 'latin1');
    const headMatch = /\r?\n\r?\n/.exec(raw);
    const headerText = headMatch === null ? raw : raw.slice(0, headMatch.index);
    const headerLines = headerText.split('\n');
    const headers = [];
    let current;
    for (const rawLine of headerLines) {
        const line = rawLine.replace(/\r$/, '');
        if (/^[ \t]/.test(line) && current !== undefined) {
            current.value += ` ${line.trim()}`;
            continue;
        }
        const colon = line.indexOf(':');
        if (colon <= 0)
            continue;
        if (current !== undefined)
            headers.push({ name: current.name, value: decodeHeaderValue(current.value) });
        current = { name: line.slice(0, colon).trim(), value: line.slice(colon + 1).trim() };
    }
    if (current !== undefined)
        headers.push({ name: current.name, value: decodeHeaderValue(current.value) });
    let body = headMatch === null ? working.subarray(working.length) : working.subarray(headMatch.index + headMatch[0].length);
    if (isMbox) {
        // Undo mboxrd ">From " quoting line by line without re-encoding bytes.
        const bodyTextLatin = body.toString('latin1');
        if (/(^|\n)>+From /.test(bodyTextLatin)) {
            body = Buffer.from(bodyTextLatin.replace(/(^|\n)(>+)(From )/g, (_m, pre, gt, rest) => `${pre}${'>'.repeat(Math.max(0, gt.length - 1))}${rest}`), 'latin1');
        }
    }
    return { headers, body, headEnd: 0 };
}
function parseEntity(headers, body, depth = 0) {
    if (depth > 8)
        return [{ headers, body }];
    const ctype = parseContentTypeHeader(headerValue(headers, 'content-type'));
    const boundary = ctype.params.boundary;
    if (ctype.type.startsWith('multipart/') && boundary) {
        const raw = body.toString('latin1');
        const marker = `--${boundary}`;
        const segments = raw.split(/\r?\n?--/).map(segment => segment);
        // Robust boundary split: find lines equal to "--boundary" or "--boundary--".
        const linesInfo = [];
        const needle = `--${boundary}`;
        const parts = [];
        let searchFrom = 0;
        const positions = [];
        for (;;) {
            const idx = raw.indexOf(needle, searchFrom);
            if (idx < 0)
                break;
            const atLineStart = idx === 0 || raw[idx - 1] === '\n';
            const after = raw.slice(idx + needle.length);
            const closing = after.startsWith('--');
            const validFollow = closing || after.startsWith('\r\n') || after.startsWith('\n') || /^[ \t]*\r?\n/.test(after) || idx + needle.length === raw.length;
            if (atLineStart && validFollow) {
                let lineEnd = raw.indexOf('\n', idx + needle.length);
                if (lineEnd < 0)
                    lineEnd = raw.length;
                else
                    lineEnd += 1;
                positions.push({ index: idx, closing, lineEnd });
            }
            searchFrom = idx + needle.length;
            if (positions.length > 500)
                break;
        }
        for (let i = 0; i < positions.length - 1 || (i === positions.length - 1 && positions[i].closing); i += 1) {
            if (positions[i].closing)
                break;
            const start = positions[i].lineEnd;
            const end = i + 1 < positions.length ? positions[i + 1].index : raw.length;
            if (end <= start)
                continue;
            let partText = raw.slice(start, end);
            // Trim the trailing newline before the next boundary.
            partText = partText.replace(/\r?\n$/, '');
            const partBuffer = Buffer.from(partText, 'latin1');
            const headMatch = /\r?\n\r?\n/.exec(partText);
            let partHeaderText = '';
            let partBody = partBuffer;
            if (headMatch !== null) {
                partHeaderText = partText.slice(0, headMatch.index);
                partBody = partBuffer.subarray(headMatch.index + headMatch[0].length);
            }
            const partHeaders = parseHeaderBlock(partHeaderText);
            parts.push(...parseEntity(partHeaders, partBody, depth + 1));
        }
        if (parts.length > 0)
            return parts;
        // Fallback: try splitting by marker strings.
        void segments;
        void linesInfo;
        void marker;
        return [];
    }
    const cte = (headerValue(headers, 'content-transfer-encoding') ?? '').toLowerCase().trim();
    let decoded = body;
    if (cte === 'base64') {
        decoded = decodeBase64Bytes(body.toString('latin1'));
    }
    else if (cte === 'quoted-printable') {
        decoded = decodeQuotedPrintable(body.toString('latin1'));
    }
    return [{ headers, body: decoded }];
}
function decodeEntityText(headers, body) {
    const ctype = parseContentTypeHeader(headerValue(headers, 'content-type'));
    return decodeBytes(body, ctype.params.charset);
}
function getFilename(headers) {
    const ctype = parseContentTypeHeader(headerValue(headers, 'content-type'));
    if (ctype.params.name)
        return ctype.params.name;
    const disposition = headerValue(headers, 'content-disposition');
    if (disposition) {
        const parsed = parseContentTypeHeader(`x/x; ${disposition.split(';').slice(1).join(';')}`);
        if (parsed.params.filename)
            return parsed.params.filename;
    }
    return undefined;
}
function looksBinary(buf) {
    const sample = buf.subarray(0, Math.min(buf.length, 4096));
    for (const byte of sample) {
        if (byte === 0)
            return true;
    }
    return false;
}
function deriveListFromHeaders(headers) {
    const listId = headerValue(headers, 'list-id');
    if (listId) {
        const m = /<([^>]+)>/.exec(listId) ?? [undefined, listId];
        const value = (m[1] ?? listId).trim();
        const first = value.split('.')[0];
        if (first)
            return first;
    }
    const mailing = headerValue(headers, 'x-mailing-list');
    if (mailing)
        return mailing.split('@')[0];
    const listPost = headerValue(headers, 'list-post') ?? headerValue(headers, 'mailing-list');
    if (listPost) {
        const email = /([A-Za-z0-9._-]+)@/.exec(listPost);
        if (email)
            return email[1];
    }
    return '';
}
function buildExcerpt(text) {
    const lines = text.replace(/\r\n?/g, '\n').split('\n');
    const kept = [];
    let inDiff = false;
    for (const line of lines) {
        if (/^(diff --git |@@ -|-- $)/.test(line)) {
            inDiff = true;
            continue;
        }
        if (inDiff) {
            if (/^(Signed-off-by|Reviewed-by|Acked-by|Tested-by|Link|Cc):/i.test(line))
                inDiff = false;
            else
                continue;
        }
        const trimmed = line.trim();
        if (trimmed === '')
            continue;
        if (/^>/.test(trimmed))
            continue;
        if (/^(Signed-off-by|Reviewed-by|Acked-by|Tested-by|Cc|Link):/i.test(trimmed))
            continue;
        if (/^--\s*$/.test(trimmed))
            break;
        kept.push(trimmed);
        if (kept.join(' ').length > 420)
            break;
    }
    return truncateText(kept.join(' ').replace(/\s+/g, ' ').trim(), 360);
}
export const MAIL_PARSE_VERSION = 4;
/** The /all/ raw endpoint can return several deliveries wrapped in an mboxrd envelope. */
export function unwrapLoreMail(bytes, expectedId) {
    if (!bytes.subarray(0, 14).toString('latin1').startsWith('From mboxrd@z '))
        return bytes;
    const entries = splitMbox(bytes);
    const id = expectedId?.toLowerCase();
    const entry = id ? entries.find(item => {
        const { headers } = splitRawMessage(item, 'mbox');
        return normalizeMessageId(headerValue(headers, 'message-id')).toLowerCase() === id;
    }) : entries[0];
    if (!entry)
        throw new Error('Requested Message-ID missing from archive response');
    const raw = entry.toString('latin1');
    return Buffer.from(raw.slice(raw.indexOf('\n') + 1).replace(/^>(>*From )/gm, '$1'), 'latin1');
}
/**
 * Parse one raw RFC 5322 message (mbox entry, NNTP article, or raw file).
 */
export function parseRawMail(input, ctx = {}) {
    const bytes = Buffer.isBuffer(input) ? input : Buffer.from(input, 'utf8');
    const buffer = unwrapLoreMail(bytes, ctx.idFallback);
    const format = ctx.format ?? 'auto';
    const { headers: rawHeaders, body } = splitRawMessage(buffer, format);
    const parts = parseEntity(rawHeaders, body);
    let plainText;
    let htmlText;
    const attachments = [];
    let inlineImages = 0;
    let partCount = parts.length;
    for (const part of parts) {
        const ctype = parseContentTypeHeader(headerValue(part.headers, 'content-type'));
        const disposition = (headerValue(part.headers, 'content-disposition') ?? '').toLowerCase();
        const filename = getFilename(part.headers);
        if (ctype.type.startsWith('multipart/'))
            continue;
        if (disposition.includes('attachment') || (filename !== undefined && !ctype.type.startsWith('text/'))) {
            attachments.push({ name: filename ?? 'attachment', contentType: ctype.type, bytes: part.body.length });
            continue;
        }
        if (ctype.type === 'text/plain') {
            const decoded = decodeEntityText(part.headers, part.body);
            if (plainText === undefined || decoded.length > plainText.length)
                plainText = decoded;
        }
        else if (ctype.type === 'text/html') {
            htmlText = decodeEntityText(part.headers, part.body);
        }
        else if (ctype.type.startsWith('image/') && filename !== undefined) {
            inlineImages += 1;
            attachments.push({ name: filename, contentType: ctype.type, bytes: part.body.length });
        }
        else if (ctype.type === 'message/rfc822') {
            attachments.push({ name: filename ?? 'forwarded.eml', contentType: ctype.type, bytes: part.body.length });
        }
        else if (part.body.length > 0 && !looksBinary(part.body) && ctype.type.startsWith('text/')) {
            // Other textual parts (e.g. text/x-patch) can contribute.
            const decoded = decodeEntityText(part.headers, part.body);
            if (plainText === undefined)
                plainText = decoded;
        }
        else if (part.body.length > 0) {
            attachments.push({ name: filename ?? 'part', contentType: ctype.type, bytes: part.body.length });
        }
    }
    let bodyFormat = 'plain';
    let bodyText = '';
    if (plainText !== undefined) {
        bodyText = plainText.replace(/\r\n?/g, '\n');
        bodyFormat = 'plain';
    }
    else if (htmlText !== undefined) {
        bodyText = htmlToText(htmlText);
        bodyFormat = 'html';
    }
    // Drop a trailing PGP signature that only carries noise.
    const topHeaders = rawHeaders;
    const subjectHeader = headerValue(topHeaders, 'subject') ?? '';
    const fromHeader = headerValue(topHeaders, 'from') ?? '';
    const from = parseSingleAddress(fromHeader);
    const parsedSubject = parseSubject(subjectHeader, from.email, from.name);
    const id = normalizeMessageId(headerValue(topHeaders, 'message-id')) || ctx.idFallback || `generated-${sha1Hex(buffer)}@lore-lens`;
    const inReplyTo = normalizeMessageId(headerValue(topHeaders, 'in-reply-to')) || undefined;
    const references = extractReferencesHeader(headerValue(topHeaders, 'references'));
    if (inReplyTo && !references.some(ref => ref.toLowerCase() === inReplyTo.toLowerCase()))
        references.push(inReplyTo);
    const date = parseDateHeader(headerValue(topHeaders, 'date')) || ctx.dateFallback || 0;
    const to = parseAddressList(headerValues(topHeaders, 'to').join(', ')).map(addr => (addr.name && addr.name !== addr.email.split('@')[0] ? `${addr.name} <${addr.email}>` : addr.email)).filter(Boolean);
    const cc = parseAddressList(headerValues(topHeaders, 'cc').join(', ')).map(addr => (addr.name && addr.name !== addr.email.split('@')[0] ? `${addr.name} <${addr.email}>` : addr.email)).filter(Boolean);
    const patch = parsePatch(bodyText);
    const diffstat = !patch.isPatch && parsedSubject.isPatch ? parseDiffstatSummary(bodyText) : undefined;
    const list = ctx.list || deriveListFromHeaders(topHeaders);
    const excerpt = buildExcerpt(bodyText);
    const rawHeadersEntries = rawHeaders.map(h => [h.name, h.value]);
    const mime = {
        contentType: parseContentTypeHeader(headerValue(topHeaders, 'content-type')).type,
        rawHeaders: rawHeadersEntries,
        to,
        cc,
        messageIdHeader: headerValue(topHeaders, 'message-id') ?? `<${id}>`,
        references,
        ...(inReplyTo === undefined ? {} : { inReplyTo }),
        parts: partCount + inlineImages,
        attachments,
        hasHtml: htmlText !== undefined,
    };
    const summary = {
        id,
        list,
        subject: parsedSubject.subject,
        baseSubject: parsedSubject.baseSubject,
        fromName: from.name || from.email,
        fromEmail: from.email,
        date,
        ...(to.length > 0 ? { to } : {}),
        ...(inReplyTo === undefined ? {} : { inReplyTo }),
        references,
        bytes: buffer.length,
        lines: bodyText.split('\n').length,
        source: ctx.source ?? 'archive',
        ...(ctx.msgNumber === undefined ? {} : { msgNumber: ctx.msgNumber }),
        type: parsedSubject.type,
        isPatch: patch.isPatch || parsedSubject.isPatch,
        isCover: parsedSubject.isCover,
        ...(parsedSubject.patchVersion === undefined ? {} : { patchVersion: parsedSubject.patchVersion }),
        ...(parsedSubject.patchIndex === undefined ? {} : { patchIndex: parsedSubject.patchIndex }),
        ...(parsedSubject.patchTotal === undefined ? {} : { patchTotal: parsedSubject.patchTotal }),
        ...(patch.files.length > 0 ? { files: patch.files.map(file => file.path) } : {}),
        ...(patch.isPatch
            ? { additions: patch.additions, deletions: patch.deletions, hasDiff: true }
            : diffstat
                ? { additions: diffstat.additions, deletions: diffstat.deletions }
                : {}),
        isBot: parsedSubject.isBot,
        excerpt,
        searchText: `${parsedSubject.subject}\n${from.name} ${from.email}\n${bodyText.slice(0, 3000)}`.toLowerCase(),
        fetched: true,
        ...(ctx.archiveNote === undefined ? {} : { archivedAt: Date.now() }),
    };
    return {
        ...summary,
        bodyText,
        ...(htmlText === undefined ? {} : { bodyHtml: htmlText }),
        bodyFormat,
        mime,
        patch,
        rawHeaders: rawHeadersEntries,
        ...(ctx.archiveNote === undefined ? {} : { archiveNote: ctx.archiveNote }),
        parserVersion: MAIL_PARSE_VERSION,
        hash: sha1Hex(buffer),
        fetchedAt: Date.now(),
    };
}
/** Split an mbox stream (e.g. public-inbox t.mbox.gz) into individual message buffers. */
export function splitMbox(buffer) {
    const raw = buffer.toString('latin1');
    const lines = raw.split('\n');
    const starts = [];
    let offset = 0;
    for (const line of lines) {
        if (/^From [^\n]*$/.test(line.replace(/\r$/, ''))) {
            // Only treat as separator if it looks like mbox "From " envelope line.
            if (/^From [^@\s]+@|^From mboxrd@z|^From \S+\s+\w{3}\s+\w{3}\s+\d+/.test(line)) {
                starts.push(offset);
            }
        }
        offset += line.length + 1;
    }
    if (starts.length === 0)
        return buffer.length > 0 ? [buffer] : [];
    const messages = [];
    for (let i = 0; i < starts.length; i += 1) {
        const start = starts[i];
        const end = i + 1 < starts.length ? starts[i + 1] : raw.length;
        const chunk = raw.slice(start, end).replace(/\n+$/, '\n');
        if (chunk.trim() !== '')
            messages.push(Buffer.from(chunk, 'latin1'));
    }
    return messages;
}
