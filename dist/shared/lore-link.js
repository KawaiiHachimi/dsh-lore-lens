export function normalizeCitationId(value) {
    return value
        .trim()
        .replace(/^<+|>+$/g, '')
        .toLowerCase();
}
export function parseLoreCitation(href) {
    let url;
    try {
        url = new URL(href);
    }
    catch {
        return undefined;
    }
    if (url.protocol !== 'https:' && url.protocol !== 'http:')
        return undefined;
    if (url.hostname !== 'lore.kernel.org')
        return undefined;
    const parts = url.pathname.split('/').filter(Boolean);
    if (parts.length < 2)
        return undefined;
    parts.shift();
    if (parts[parts.length - 1]?.toLowerCase() === 'raw')
        parts.pop();
    let decoded = '';
    try {
        decoded = decodeURIComponent(parts.join('/'));
    }
    catch {
        return undefined;
    }
    const id = decoded.replace(/\/+$/g, '').trim().replace(/^<+|>+$/g, '').trim();
    if (id === '')
        return undefined;
    const hash = /^#([pl])(\d+)/i.exec(url.hash);
    return {
        id,
        ...(hash ? { anchor: { kind: hash[1].toUpperCase(), value: Number(hash[2]) } } : {}),
    };
}
