import { LoreHttpProvider } from './lore-http.js';
import { LoreNntpProvider } from './lore-nntp.js';
import { isAbortLike, ProviderError } from './types.js';
function providerOrder(settings) {
    const order = [];
    const push = (id) => {
        if (id === undefined || id === 'none' || id === 'auto')
            return;
        if (!order.includes(id))
            order.push(id);
    };
    if (settings.primarySource === 'auto') {
        push('lore-http');
        push('lore-nntp');
    }
    else if (settings.primarySource === 'none') {
        // No primary selected: still allow the configured fallback to serve reads.
    }
    else {
        push(settings.primarySource);
    }
    push(settings.fallbackSource);
    return order;
}
export class ProviderRegistry {
    providers = new Map();
    lastConfigKey = '';
    lastErrors = new Map();
    lastSuccess = new Map();
    served = new Map();
    lastProbe = new Map();
    settings;
    constructor(settings) {
        this.settings = settings;
        this.rebuild();
    }
    update(settings) {
        this.settings = settings;
        this.rebuild();
    }
    getSettings() {
        return this.settings;
    }
    configKey(settings) {
        return JSON.stringify({
            http: settings.http,
            nntp: settings.nntp,
            lists: settings.watchedLists,
        });
    }
    rebuild() {
        const key = this.configKey(this.settings);
        if (key === this.lastConfigKey && this.providers.size > 0)
            return;
        // Recreate only providers whose config changed.
        const previousHttp = this.providers.get('lore-http');
        const previousNntp = this.providers.get('lore-nntp');
        const prevConfig = this.lastConfigKey ? JSON.parse(this.lastConfigKey) : {};
        const nextConfig = JSON.parse(key);
        const httpChanged = JSON.stringify(prevConfig.http) !== JSON.stringify(nextConfig.http);
        const listsChanged = JSON.stringify(prevConfig.lists) !== JSON.stringify(nextConfig.lists);
        if (previousHttp === undefined || httpChanged || listsChanged) {
            previousHttp?.dispose();
            this.providers.set('lore-http', new LoreHttpProvider({
                baseUrl: this.settings.http.baseUrl,
                userAgent: this.settings.http.userAgent,
                timeoutMs: this.settings.http.timeoutMs,
                minIntervalMs: this.settings.http.minIntervalMs,
                defaultList: this.settings.watchedLists[0] ?? 'linux-block',
            }));
        }
        if (previousNntp === undefined || JSON.stringify(prevConfig.nntp) !== JSON.stringify(nextConfig.nntp)) {
            previousNntp?.dispose();
            this.providers.set('lore-nntp', new LoreNntpProvider({
                host: this.settings.nntp.host,
                port: this.settings.nntp.port,
                tls: this.settings.nntp.tls,
                timeoutMs: this.settings.nntp.timeoutMs,
                minIntervalMs: this.settings.nntp.minIntervalMs,
            }));
        }
        this.lastConfigKey = key;
    }
    order() {
        return providerOrder(this.settings);
    }
    getProvider(id) {
        return this.providers.get(id);
    }
    /** Run one operation trying the primary provider first and the fallback on failure. */
    async run(operation, options = {}) {
        const order = options.only ?? this.order();
        if (order.length === 0) {
            throw new ProviderError('lore-http', 'unsupported', 'No mail source provider is enabled. Choose a primary source in Lore Lens settings.');
        }
        const attempts = [];
        let lastError;
        for (const id of order) {
            if (options.signal?.aborted) {
                throw new ProviderError(id, 'aborted', 'request aborted');
            }
            const provider = this.providers.get(id);
            if (provider === undefined)
                continue;
            if (options.requireCapability !== undefined && !provider.capabilities[options.requireCapability]) {
                attempts.push({ providerId: id, error: `capability ${String(options.requireCapability)} not supported`, kind: 'unsupported' });
                lastError = new ProviderError(id, 'unsupported', `${provider.name} does not support ${String(options.requireCapability)}`);
                continue;
            }
            try {
                const value = await operation(provider);
                this.lastErrors.delete(id);
                this.lastSuccess.set(id, Date.now());
                this.served.set(id, (this.served.get(id) ?? 0) + 1);
                return { value, providerId: id, attempts };
            }
            catch (error) {
                if (isAbortLike(error)) {
                    throw error instanceof ProviderError ? error : new ProviderError(id, 'aborted', 'request aborted');
                }
                lastError = error;
                const kind = error instanceof ProviderError ? error.kind : 'unknown';
                const message = error instanceof Error ? error.message : String(error);
                this.lastErrors.set(id, message);
                attempts.push({ providerId: id, error: message, kind });
                if (kind === 'aborted')
                    throw error;
            }
        }
        const base = lastError instanceof ProviderError ? lastError : new ProviderError((order[0] ?? 'lore-http'), 'unknown', lastError instanceof Error ? lastError.message : String(lastError));
        const combined = attempts.map(a => `${a.providerId}: ${a.error}`).join(' | ');
        throw new ProviderError(base.providerId, base.kind, combined || base.message, {
            status: base.status,
            retryable: base.retryable,
            details: { attempts },
            cause: base,
        });
    }
    async recent(list, limit, signal) {
        return this.run(provider => provider.recent(list, { limit }, signal), { signal });
    }
    async older(list, cursor, limit, signal) {
        return this.run(provider => provider.older(list, cursor, limit, signal), { signal });
    }
    async fetchRaw(list, id, signal) {
        return this.run(provider => provider.fetchRaw(list, id, signal), { signal });
    }
    async fetchThread(list, id, signal) {
        return this.run(provider => provider.fetchThread(list, id, signal), { signal, requireCapability: 'fullThread' });
    }
    async search(list, translatedQuery, options, signal) {
        return this.run(provider => provider.search(list, translatedQuery, options, signal), { signal, requireCapability: 'remoteSearch' });
    }
    async probe(id, signal) {
        const provider = this.providers.get(id);
        if (provider === undefined) {
            return { providerId: id, ok: false, latencyMs: 0, message: `Provider ${id} is not available`, kind: 'error' };
        }
        const started = Date.now();
        let result;
        try {
            result = await provider.probe(signal);
        }
        catch (error) {
            result = {
                providerId: id,
                ok: false,
                latencyMs: Date.now() - started,
                message: error instanceof Error ? error.message : String(error),
                kind: 'error',
            };
        }
        this.lastProbe.set(id, result);
        if (result.ok) {
            this.lastSuccess.set(id, Date.now());
            this.lastErrors.delete(id);
        }
        else {
            this.lastErrors.set(id, result.message);
        }
        return result;
    }
    statuses() {
        const order = this.order();
        const primaryIds = this.settings.primarySource === 'auto'
            ? ['lore-http', 'lore-nntp']
            : this.settings.primarySource === 'none' ? [] : [this.settings.primarySource];
        const ids = ['lore-http', 'lore-nntp'];
        return ids.map(id => {
            const provider = this.providers.get(id);
            const role = primaryIds.includes(id) ? 'primary' : order.includes(id) ? 'fallback' : 'inactive';
            const status = {
                id,
                name: provider?.name ?? id,
                role,
                enabled: order.includes(id),
                capabilities: provider?.capabilities ?? {
                    recent: false, olderPaging: false, rawMail: false, fullThread: false,
                    remoteSearch: false, incremental: false, crossListMessageId: false,
                },
                ...(this.lastProbe.has(id) ? { lastProbe: this.lastProbe.get(id) } : {}),
                ...(this.lastErrors.has(id) ? { lastError: this.lastErrors.get(id) } : {}),
                ...(this.lastSuccess.has(id) ? { lastSuccessAt: this.lastSuccess.get(id) } : {}),
                servedRequests: this.served.get(id) ?? 0,
            };
            return status;
        });
    }
    dispose() {
        for (const provider of this.providers.values())
            provider.dispose();
        this.providers.clear();
    }
}
