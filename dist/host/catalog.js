import { gunzipSync } from 'node:zlib';
import { KNOWN_LISTS } from './store.js';
import { fetchWithPolicy, RateLimiter } from './providers/http.js';
const DAY = 86_400_000;
export function parseCatalog(buffer) {
    const json = buffer[0] === 0x1f && buffer[1] === 0x8b
        ? gunzipSync(buffer, { maxOutputLength: 16 * 1024 * 1024 }) : buffer;
    const manifest = JSON.parse(json.toString('utf8'));
    if (!manifest || typeof manifest !== 'object' || Array.isArray(manifest))
        throw Error('Invalid Lore manifest');
    const entries = new Map();
    for (const [path, meta] of Object.entries(manifest)) {
        // public-inbox v2 publishes one repository per epoch, v1 uses a single repository.
        const name = /^\/([a-z0-9][a-z0-9._+-]*)(?:\/git\/\d+\.git|\.git)$/i.exec(path)?.[1]?.toLowerCase();
        if (!name || !meta || typeof meta !== 'object')
            continue;
        const description = typeof meta.description === 'string'
            ? meta.description.replace(/\s*\[epoch \d+\]\s*$/i, '').trim() : '';
        if (!entries.has(name) || !entries.get(name))
            entries.set(name, description);
    }
    if (!entries.size)
        throw Error('Lore manifest contains no mailing-list archives');
    return Array.from(entries, ([name, description]) => ({ name, description })).sort((a, b) => a.name.localeCompare(b.name));
}
export class LoreCatalog {
    store;
    pending = new Map();
    controller = new AbortController();
    constructor(store) {
        this.store = store;
    }
    cached(baseUrl = this.store.getSettings().http.baseUrl.replace(/\/+$/, '')) {
        const cached = this.store.readCatalog(baseUrl);
        return cached ? { ...cached, source: 'cache' } : { entries: KNOWN_LISTS, source: 'builtin' };
    }
    async load(force = false) {
        const http = this.store.getSettings().http;
        const base = http.baseUrl.replace(/\/+$/, '');
        const active = this.pending.get(base);
        if (active)
            return active;
        const previous = this.cached(base);
        if (!force && previous.updatedAt && Date.now() - previous.updatedAt < DAY)
            return previous;
        const refresh = async () => {
            try {
                const { buffer } = await fetchWithPolicy(base + '/manifest.js.gz', 'lore-http', { ...http, maxRetries: 0 }, new RateLimiter(http.minIntervalMs), { accept: 'application/gzip, application/json', signal: this.controller.signal });
                const entries = parseCatalog(buffer);
                const updatedAt = Date.now();
                this.store.saveCatalog(base, entries, updatedAt);
                return { entries, updatedAt, source: 'upstream' };
            }
            catch (err) {
                return { ...previous, error: err instanceof Error ? err.message : String(err) };
            }
        };
        const task = refresh();
        this.pending.set(base, task);
        try {
            return await task;
        }
        finally {
            this.pending.delete(base);
        }
    }
    dispose() { this.controller.abort(); }
}
