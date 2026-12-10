export function mboxFromLine(entry) {
    const address = (entry.from ?? '').replace(/[\r\n<>]/g, '').trim() || 'unknown';
    const date = entry.date !== undefined && Number.isFinite(entry.date) ? new Date(entry.date) : new Date(0);
    const text = Number.isNaN(date.getTime()) ? 'Thu Jan  1 00:00:00 1970 +0000' : ctimeUtc(date);
    return `From ${address} ${text}`;
}
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function pad(value, width = 2) {
    return String(value).padStart(width, '0');
}
function ctimeUtc(date) {
    return `${DAYS[date.getUTCDay()]} ${MONTHS[date.getUTCMonth()]} ${String(date.getUTCDate()).padStart(2, ' ')} ${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())}:${pad(date.getUTCSeconds())} ${date.getUTCFullYear()} +0000`;
}
export function mboxEntryText(entry) {
    const raw = entry.raw.replace(/\r\n?/g, '\n');
    const headersEnd = raw.indexOf('\n\n');
    const head = headersEnd >= 0 ? raw.slice(0, headersEnd + 2) : raw + '\n';
    const body = headersEnd >= 0 ? raw.slice(headersEnd + 2) : '';
    const escaped = body.replace(/^(>*From )/gm, '>$1');
    const normalized = escaped.endsWith('\n') || escaped === '' ? escaped : escaped + '\n';
    return `${mboxFromLine(entry)}\n${head}${normalized}\n`;
}
export function buildMbox(entries) {
    return entries.map(mboxEntryText).join('');
}
