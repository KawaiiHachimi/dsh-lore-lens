/** Polite HTTP client with rate limiting, retry/backoff and Anubis detection. */
import { ProviderError } from './types.js';
export class RateLimiter {
    minIntervalMs;
    nextSlot = 0;
    constructor(minIntervalMs) {
        this.minIntervalMs = minIntervalMs;
    }
    async wait(signal) {
        const now = Date.now();
        const slot = Math.max(now, this.nextSlot);
        this.nextSlot = slot + Math.max(0, this.minIntervalMs);
        const delay = slot - now;
        if (delay <= 0)
            return;
        await sleep(delay, signal);
    }
}
export function sleep(ms, signal) {
    return new Promise((resolve, reject) => {
        if (signal?.aborted) {
            reject(new ProviderError('lore-http', 'aborted', 'aborted'));
            return;
        }
        const timer = setTimeout(() => {
            signal?.removeEventListener('abort', onAbort);
            resolve();
        }, ms);
        const onAbort = () => {
            clearTimeout(timer);
            reject(new ProviderError('lore-http', 'aborted', 'aborted'));
        };
        signal?.addEventListener('abort', onAbort, { once: true });
    });
}
const DEFAULT_MAX_BYTES = 20 * 1024 * 1024;
async function readLimitedBuffer(response, providerId, maxBytes) {
    if (!response.body)
        return Buffer.alloc(0);
    const reader = response.body.getReader();
    const chunks = [];
    let total = 0;
    try {
        for (;;) {
            const { done, value } = await reader.read();
            if (done)
                break;
            if (!value || value.byteLength === 0)
                continue;
            total += value.byteLength;
            if (total > maxBytes) {
                try {
                    await reader.cancel();
                }
                catch { /* ignore */ }
                throw new ProviderError(providerId, 'http', `Response exceeded ${maxBytes} bytes limit`, { retryable: false });
            }
            chunks.push(Buffer.from(value));
        }
    }
    finally {
        try {
            reader.releaseLock();
        }
        catch { /* ignore */ }
    }
    return Buffer.concat(chunks, total);
}
const ANUBIS_MARKERS = [
    'Making sure you&#39;re not a bot',
    "Making sure you're not a bot",
    '/.within.website/',
    'anubis_challenge',
    'id="anubis_',
];
export function detectAnubis(buffer, contentType) {
    if (!contentType.includes('html'))
        return false;
    const head = buffer.subarray(0, Math.min(buffer.length, 8192)).toString('utf8').toLowerCase();
    return ANUBIS_MARKERS.some(marker => head.includes(marker.toLowerCase()));
}
/**
 * Fetch one URL with caller cancellation, timeout, polite spacing and bounded retries.
 */
export async function fetchWithPolicy(url, providerId, client, limiter, options = {}) {
    const maxRetries = client.maxRetries ?? 2;
    let attempt = 0;
    let lastError;
    while (attempt <= maxRetries) {
        if (options.signal?.aborted) {
            throw new ProviderError(providerId, 'aborted', 'request aborted');
        }
        await limiter.wait(options.signal);
        const timeoutController = new AbortController();
        const timer = setTimeout(() => timeoutController.abort(new DOMException('timeout', 'TimeoutError')), client.timeoutMs);
        const combined = options.signal !== undefined
            ? AbortSignal.any !== undefined
                ? AbortSignal.any([options.signal, timeoutController.signal])
                : timeoutController.signal
            : timeoutController.signal;
        let cleanupTimer = true;
        try {
            const response = await fetch(url, {
                method: options.method ?? 'GET',
                headers: {
                    'User-Agent': client.userAgent,
                    'Accept': options.accept ?? 'text/plain, application/atom+xml, */*;q=0.8',
                },
                redirect: 'follow',
                signal: combined,
            });
            const buffer = await readLimitedBuffer(response, providerId, options.maxBytes ?? DEFAULT_MAX_BYTES);
            const contentType = response.headers.get('content-type') ?? '';
            if (response.status === 403) {
                throw new ProviderError(providerId, 'forbidden', `HTTP 403 Forbidden from ${new URL(url).host}`, { status: 403, retryable: false });
            }
            if (response.status === 429) {
                const retryAfter = response.headers.get('retry-after');
                let delayMs = 1000 * (attempt + 1);
                if (retryAfter !== null) {
                    const sec = Number(retryAfter);
                    if (Number.isFinite(sec))
                        delayMs = Math.min(10_000, Math.max(200, sec * 1000));
                }
                lastError = new ProviderError(providerId, 'rate_limited', `HTTP 429 Too Many Requests (retry after ${Math.round(delayMs / 1000)}s)`, { status: 429, retryable: true });
                if (attempt < maxRetries) {
                    await sleep(delayMs, options.signal);
                    attempt += 1;
                    continue;
                }
                throw lastError;
            }
            if (response.status === 404) {
                throw new ProviderError(providerId, 'not_found', `HTTP 404 Not Found: ${url}`, { status: 404, retryable: false });
            }
            if (detectAnubis(buffer, contentType)) {
                throw new ProviderError(providerId, 'anubis', `Anubis browser verification page detected at ${new URL(url).host}; switching source or retrying later is required.`, { status: response.status, retryable: false, details: { url } });
            }
            if (response.status >= 500) {
                lastError = new ProviderError(providerId, 'http', `HTTP ${response.status} server error from ${new URL(url).host}`, { status: response.status, retryable: true });
                if (attempt < maxRetries) {
                    await sleep(400 * 2 ** attempt, options.signal);
                    attempt += 1;
                    continue;
                }
                throw lastError;
            }
            if (!response.ok) {
                throw new ProviderError(providerId, 'http', `HTTP ${response.status} ${response.statusText} from ${new URL(url).host}`, { status: response.status, retryable: false });
            }
            return { status: response.status, headers: response.headers, buffer, url: response.url || url };
        }
        catch (error) {
            cleanupTimer = false;
            clearTimeout(timer);
            if (error instanceof ProviderError) {
                if (error.kind === 'aborted')
                    throw error;
                if (!error.retryable || attempt >= maxRetries)
                    throw error;
                lastError = error;
                await sleep(400 * 2 ** attempt, options.signal);
                attempt += 1;
                continue;
            }
            if (options.signal?.aborted) {
                throw new ProviderError(providerId, 'aborted', 'request aborted', { cause: error });
            }
            const timedOut = timeoutController.signal.aborted || (error instanceof Error && (error.name === 'TimeoutError' || /timeout/i.test(error.message)));
            const networkError = new ProviderError(providerId, timedOut ? 'timeout' : 'network', timedOut
                ? `Request timed out after ${client.timeoutMs}ms: ${url}`
                : `Network error fetching ${url}: ${error instanceof Error ? error.message : String(error)}`, { retryable: true, cause: error });
            lastError = networkError;
            if (attempt < maxRetries) {
                clearTimeout(timer);
                await sleep(400 * 2 ** attempt, options.signal);
                attempt += 1;
                continue;
            }
            throw networkError;
        }
        finally {
            if (cleanupTimer)
                clearTimeout(timer);
            else
                clearTimeout(timer);
        }
    }
    throw lastError ?? new ProviderError(providerId, 'unknown', `request failed: ${url}`);
}
export async function fetchText(url, providerId, client, limiter, options = {}) {
    const response = await fetchWithPolicy(url, providerId, client, limiter, options);
    return { text: response.buffer.toString('utf8'), response };
}
