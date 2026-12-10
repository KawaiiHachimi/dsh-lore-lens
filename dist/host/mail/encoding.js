/** Binary-safe MIME decoding helpers, XML/HTML text utilities and IDs. */
import { createHash } from 'node:crypto';
const CHARSET_ALIASES = {
    'utf8': 'utf-8',
    'utf-8': 'utf-8',
    'us-ascii': 'utf-8',
    'ascii': 'utf-8',
    'utf-8;': 'utf-8',
    'iso-8859-1': 'windows-1252',
    'latin1': 'windows-1252',
    'latin-1': 'windows-1252',
    'gb2312': 'gb18030',
    'gbk': 'gb18030',
    'gb18030': 'gb18030',
    'big5': 'big5',
    'ks_c_5601-1987': 'euc-kr',
    'shift_jis': 'shift_jis',
    'sjis': 'shift_jis',
    'iso-2022-jp': 'iso-2022-jp',
    'koi8-r': 'koi8-r',
    'windows-1251': 'windows-1251',
    'windows-1252': 'windows-1252',
};
export function normalizeCharset(charset) {
    const raw = (charset ?? '').trim().replace(/^["']|["']$/g, '').toLowerCase();
    if (raw === '')
        return 'utf-8';
    return CHARSET_ALIASES[raw] ?? raw;
}
/** Decode bytes with a charset label, falling back to UTF-8. */
export function decodeBytes(input, charset) {
    const buf = Buffer.isBuffer(input) ? input : Buffer.from(input);
    // Strip a UTF-8 BOM if present.
    const body = buf.length >= 3 && buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf ? buf.subarray(3) : buf;
    const label = normalizeCharset(charset);
    try {
        return new TextDecoder(label, { fatal: false }).decode(body);
    }
    catch {
        try {
            return new TextDecoder('utf-8', { fatal: false }).decode(body);
        }
        catch {
            return body.toString('latin1');
        }
    }
}
/** Decode a quoted-printable body into raw bytes. */
export function decodeQuotedPrintable(input) {
    const text = input.replace(/=\r?\n/g, '');
    const bytes = [];
    for (let i = 0; i < text.length; i += 1) {
        const ch = text[i];
        if (ch === '=' && i + 2 < text.length) {
            const hex = text.slice(i + 1, i + 3);
            if (/^[0-9a-fA-F]{2}$/.test(hex)) {
                bytes.push(parseInt(hex, 16));
                i += 2;
                continue;
            }
        }
        const code = ch.charCodeAt(0);
        if (code <= 0xff) {
            bytes.push(code);
        }
        else {
            // Preserve non-latin characters that were already decoded as UTF-8.
            bytes.push(...Buffer.from(ch, 'utf8'));
        }
    }
    return Buffer.from(bytes);
}
export function decodeBase64Bytes(input) {
    return Buffer.from(input.replace(/[^A-Za-z0-9+/=]/g, ''), 'base64');
}
function decodeQWord(text) {
    const bytes = [];
    const source = text.replace(/_/g, ' ');
    for (let i = 0; i < source.length; i += 1) {
        const ch = source[i];
        if (ch === '=' && i + 2 < source.length) {
            const hex = source.slice(i + 1, i + 3);
            if (/^[0-9a-fA-F]{2}$/.test(hex)) {
                bytes.push(parseInt(hex, 16));
                i += 2;
                continue;
            }
        }
        const code = source.charCodeAt(0);
        if (code <= 0xff)
            bytes.push(code);
        else
            bytes.push(...Buffer.from(ch, 'utf8'));
    }
    return Buffer.from(bytes);
}
/** Decode RFC 2047 encoded words (=?charset?B?...?= / =?charset?Q?...?=). */
export function decodeEncodedWords(input) {
    if (!input || !input.includes('=?'))
        return input;
    const re = /=\?([^?\s]+)\?([bBqQ])\?([^?]*)\?=/g;
    let result = '';
    let lastIndex = 0;
    let pendingBytes = null;
    let pendingCharset = '';
    const flush = () => {
        if (pendingBytes !== null) {
            result += decodeBytes(pendingBytes, pendingCharset);
            pendingBytes = null;
            pendingCharset = '';
        }
    };
    let match;
    while ((match = re.exec(input)) !== null) {
        const between = input.slice(lastIndex, match.index);
        if (pendingBytes !== null && between.trim() !== '')
            flush();
        if (pendingBytes === null && between !== '')
            result += between;
        if (pendingBytes !== null && between.trim() === '') {
            // Adjacent encoded words separated only by linear whitespace combine.
        }
        const charset = match[1].replace(/\*.*$/, '');
        const enc = match[2].toLowerCase();
        const payload = match[3];
        const bytes = enc === 'b' ? decodeBase64Bytes(payload) : decodeQWord(payload);
        if (pendingBytes !== null && normalizeCharset(pendingCharset) === normalizeCharset(charset)) {
            pendingBytes = Buffer.concat([pendingBytes, bytes]);
        }
        else {
            flush();
            pendingBytes = bytes;
            pendingCharset = charset;
        }
        lastIndex = re.lastIndex;
    }
    const rest = input.slice(lastIndex);
    if (pendingBytes !== null) {
        if (rest !== '' && rest.trim() !== '') {
            flush();
            result += rest;
        }
        else {
            flush();
            if (rest.trim() === '' && rest !== '') {
                // trailing whitespace between encoded words that did not exist
            }
        }
    }
    else {
        result += rest;
    }
    return result;
}
const XML_ENTITIES = {
    amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', copy: '©',
};
export function decodeXmlEntities(input) {
    if (!input.includes('&'))
        return input;
    return input.replace(/&(#x[0-9a-fA-F]+|#[0-9]+|[a-zA-Z][a-zA-Z0-9]+);/g, (whole, body) => {
        if (body.startsWith('#x') || body.startsWith('#X')) {
            const code = parseInt(body.slice(2), 16);
            return Number.isFinite(code) ? String.fromCodePoint(code) : whole;
        }
        if (body.startsWith('#')) {
            const code = parseInt(body.slice(1), 10);
            return Number.isFinite(code) ? String.fromCodePoint(code) : whole;
        }
        return XML_ENTITIES[body] ?? whole;
    });
}
/** Convert HTML into readable plain text (used for mail parsing and snippets). */
export function htmlToText(html) {
    const withoutNoise = html
        .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
        .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
        .replace(/<!--[\s\S]*?-->/g, '')
        .replace(/<head\b[^>]*>[\s\S]*?<\/head>/gi, '');
    const withBreaks = withoutNoise
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<\/(p|div|li|tr|h[1-6]|blockquote|pre|table)>/gi, '\n')
        .replace(/<li\b[^>]*>/gi, '  - ')
        .replace(/<hr\b[^>]*>/gi, '\n---\n')
        .replace(/<[^>]+>/g, '');
    return decodeXmlEntities(withBreaks)
        .replace(/\r\n?/g, '\n')
        .replace(/[ \t]+\n/g, '\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
}
/** Parse an RFC 5322 address list into name/email pairs. */
export function parseAddressList(header) {
    if (!header)
        return [];
    const decoded = decodeEncodedWords(header);
    const tokens = [];
    let current = '';
    let inQuote = false;
    let inAngle = false;
    let paren = 0;
    for (let i = 0; i < decoded.length; i += 1) {
        const ch = decoded[i];
        if (ch === '"' && !inAngle) {
            inQuote = !inQuote;
            current += ch;
            continue;
        }
        if (ch === '<' && !inQuote) {
            inAngle = true;
            current += ch;
            continue;
        }
        if (ch === '>' && !inQuote && inAngle) {
            inAngle = false;
            current += ch;
            continue;
        }
        if (ch === '(' && !inQuote)
            paren += 1;
        if (ch === ')' && !inQuote && paren > 0)
            paren -= 1;
        if ((ch === ',' || ch === ';') && !inQuote && !inAngle && paren === 0) {
            tokens.push(current);
            current = '';
            continue;
        }
        current += ch;
    }
    if (current.trim() !== '')
        tokens.push(current);
    const out = [];
    for (const raw of tokens) {
        const item = raw.trim().replace(/\([^()]*\)/g, ' ').trim();
        if (item === '')
            continue;
        let name = '';
        let email = '';
        const angle = /^(.*?)<([^<>]+)>/.exec(item);
        if (angle !== null) {
            name = angle[1].trim().replace(/^["']|["']$/g, '').replace(/\\"/g, '"').replace(/\s+/g, ' ').trim();
            email = angle[2].trim();
        }
        else {
            const mail = /\b[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}\b/.exec(item);
            if (mail !== null) {
                email = mail[0];
                name = item.replace(email, '').trim().replace(/^["']|["']$/g, '');
            }
            else {
                name = item;
            }
        }
        if (name === '' && email !== '')
            name = email.split('@')[0];
        if (email !== '' || name !== '')
            out.push({ name, email });
    }
    return out;
}
export function parseSingleAddress(header) {
    const list = parseAddressList(header);
    if (list.length > 0)
        return list[0];
    const trimmed = decodeEncodedWords(header ?? '').trim();
    if (trimmed.includes('<')) {
        return parseAddressList(trimmed)[0] ?? { name: trimmed, email: '' };
    }
    return { name: trimmed.split('@')[0] ?? trimmed, email: trimmed.includes('@') ? trimmed : '' };
}
export function parseDateHeader(header) {
    if (!header)
        return 0;
    const raw = header.trim();
    const parsed = Date.parse(raw);
    if (Number.isFinite(parsed) && parsed > 0)
        return parsed;
    // Strip comments and trailing timezone names and try again.
    const cleaned = raw
        .replace(/\([^)]*\)/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    const second = Date.parse(cleaned);
    if (Number.isFinite(second) && second > 0)
        return second;
    // Handle "Wed Dec 09 04:48:18 2026" style dates from NNTP overview.
    const m = /^[A-Za-z]{3}\s+([A-Za-z]{3})\s+(\d{1,2})\s+(\d{1,2}):(\d{2}):(\d{2})\s+(\d{4})$/.exec(raw);
    if (m !== null) {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const month = months.indexOf(m[1]);
        if (month >= 0) {
            return Date.UTC(Number(m[6]), month, Number(m[2]), Number(m[3]), Number(m[4]), Number(m[5]));
        }
    }
    return 0;
}
export function normalizeMessageId(raw) {
    if (!raw)
        return '';
    let value = String(raw).trim();
    const angle = /<([^<>]+)>/.exec(value);
    if (angle !== null)
        value = angle[1].trim();
    value = value.replace(/^<+|>+$/g, '').replace(/\s+/g, '');
    return value;
}
export function normalizeMsgIdKey(id) {
    return normalizeMessageId(id).toLowerCase();
}
export function extractReferencesHeader(header) {
    if (!header)
        return [];
    const ids = [];
    for (const match of header.matchAll(/<([^<>\s]+)>/g)) {
        const id = normalizeMessageId(match[1]);
        if (id !== '')
            ids.push(id);
    }
    if (ids.length === 0) {
        for (const token of header.trim().split(/\s+/)) {
            const id = normalizeMessageId(token);
            if (id.includes('@'))
                ids.push(id);
        }
    }
    return ids;
}
/** Extract the mailing list and Message-ID from a lore.kernel.org permalink. */
export function parseLoreHref(href) {
    if (!href)
        return undefined;
    try {
        const url = new URL(href, 'https://lore.kernel.org');
        const segments = url.pathname.split('/').filter(Boolean);
        if (segments.length < 2)
            return undefined;
        const list = decodeURIComponent(segments[0]);
        const idPart = segments.slice(1).join('/');
        // A permalink may be /list/<msgid>/ or /list/<msgid>/t/ etc.
        const cleaned = idPart.replace(/\/$/, '');
        const id = normalizeMessageId(decodeURIComponent(cleaned));
        if (id === '')
            return undefined;
        return { list, id };
    }
    catch {
        return undefined;
    }
}
/** Encode a Message-ID path segment while keeping familiar characters readable. */
export function encodeMsgIdPath(id) {
    return encodeURIComponent(id).replace(/%40/g, '@').replace(/%2B/gi, '+');
}
export function sha256Hex(input) {
    return createHash('sha256').update(input).digest('hex');
}
export function sha1Hex(input) {
    return createHash('sha1').update(input).digest('hex');
}
export function truncateText(text, max) {
    if (text.length <= max)
        return text;
    return `${text.slice(0, Math.max(0, max - 1))}…`;
}
export function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes < 0)
        return '0 B';
    if (bytes < 1024)
        return `${bytes} B`;
    if (bytes < 1024 * 1024)
        return `${(bytes / 1024).toFixed(1)} KiB`;
    if (bytes < 1024 * 1024 * 1024)
        return `${(bytes / (1024 * 1024)).toFixed(1)} MiB`;
    return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GiB`;
}
