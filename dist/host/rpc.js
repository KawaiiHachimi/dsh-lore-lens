import { inboxPage } from '../shared/inbox.js';
import { sanitizeSettingsInput } from './store.js';
import { mailGetResultFromEngine } from './sync/engine.js';
import { isAbortLike, ProviderError } from './providers/types.js';
import { listAvailableModels } from './ai/service.js';
import { normalizeMsgIdKey } from './mail/encoding.js';
import { openInFileManager } from './open-path.js';
import { buildMbox } from '../shared/mbox.js';
import { B4_RUN_COMMANDS, B4RunError, MUTATING_B4_COMMANDS, checkGitRepo, resolveWorkingDirectory, runB4, } from './b4-run.js';
import { checkSeriesApplies } from './series-check.js';
import { getGitInfo } from './git-info.js';
function ok(value) {
    return { ok: true, value };
}
function fail(code, message, details) {
    return { ok: false, error: { code, message, ...(details === undefined ? {} : { details }) } };
}
function isRecord(value) {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}
function str(value, max = 500) {
    if (typeof value !== 'string')
        return undefined;
    const trimmed = value.trim();
    if (trimmed === '')
        return undefined;
    return trimmed.slice(0, max);
}
function num(value) {
    if (typeof value === 'number' && Number.isFinite(value))
        return value;
    if (typeof value === 'string' && value.trim() !== '' && Number.isFinite(Number(value)))
        return Number(value);
    return undefined;
}
function describeError(error) {
    if (error instanceof ProviderError) {
        return fail(`provider/${error.kind}`, error.message, { providerId: error.providerId, status: error.status, details: error.details });
    }
    const code = typeof error?.code === 'string' ? String(error.code) : 'lore-lens/internal';
    return fail(code, error instanceof Error ? error.message : String(error));
}
export async function handleRpc(deps, method, rawParams, signal) {
    const params = isRecord(rawParams) ? rawParams : {};
    const { store, registry, engine, ctx } = deps;
    try {
        switch (method) {
            case 'bootstrap': {
                const cache = await store.cacheStats();
                const lists = new Set(store.getSettings().watchedLists);
                const listCounts = {};
                for (const summary of store.allSummaries()) {
                    if (!summary.list)
                        continue;
                    lists.add(summary.list);
                    const key = summary.list.toLowerCase();
                    listCounts[key] = (listCounts[key] ?? 0) + 1;
                }
                const entries = engine.catalog.cached().entries;
                const available = new Set(entries.map((e) => e.name));
                const catalogExtra = [...lists]
                    .filter(list => !available.has(list))
                    .map(name => ({ name, description: '' }));
                const bootstrap = {
                    settings: store.getSettings(),
                    flags: store.getFlags(),
                    views: store.listViews(),
                    ui: store.getUi(),
                    providers: registry.statuses(),
                    cache,
                    sync: engine.status(),
                    knownLists: [
                        ...entries.map(item => item.name),
                        ...catalogExtra.map(item => item.name),
                    ],
                    listCatalog: [...entries, ...catalogExtra],
                    listCounts,
                };
                return ok(bootstrap);
            }
            case 'catalog.get': {
                return ok(await engine.catalog.load(params.refresh === true));
            }
            case 'knownLists': {
                return ok((await engine.catalog.load()).entries);
            }
            case 'sync.run': {
                const lists = Array.isArray(params.lists)
                    ? params.lists.filter((item) => typeof item === 'string')
                    : undefined;
                const result = await engine.syncNow({ lists, signal });
                return ok(result);
            }
            case 'sync.status': {
                return ok(engine.status());
            }
            case 'sync.older': {
                const lists = Array.isArray(params.lists)
                    ? params.lists.filter((item) => typeof item === 'string')
                    : undefined;
                const result = await engine.extendOlder({ lists, signal, maxFetches: typeof params.maxFetches === 'number' ? params.maxFetches : 2 });
                return ok(result);
            }
            case 'sync.applyNew': {
                const applied = store.applyPendingNew();
                return ok({ applied, status: engine.status() });
            }
            case 'list.query': {
                const mode = typeof params.mode === 'string' && (params.mode === 'topic' || params.mode === 'mail' || params.mode === 'patch') ? params.mode : undefined;
                const readFilterValue = String(params.readFilter);
                const readFilter = ['all', 'patch', 'favorite', 'unread', 'watch'].includes(readFilterValue)
                    ? readFilterValue
                    : undefined;
                const request = {
                    ...(mode === undefined ? {} : { mode }),
                    query: str(params.query, 4000) ?? '',
                    ...(str(params.list, 160) === undefined ? {} : { list: str(params.list, 160) }),
                    ...(readFilter === undefined ? {} : { readFilter }),
                    cursor: typeof params.cursor === 'string' ? params.cursor : null,
                    ...(typeof params.limit === 'number' ? { limit: params.limit } : {}),
                    includeNew: params.includeNew === true,
                    loadOlder: params.loadOlder === true,
                    ...(typeof params.savedViewId === 'string' ? { savedViewId: params.savedViewId } : {}),
                };
                const result = await engine.listQuery(request, signal);
                return ok((params.projection === 'headers' || params.projection === 'reader-v2' || params.projection === 'reader-v3') ? inboxPage(result) : result);
            }
            case 'mail.get': {
                const id = str(params.id, 500);
                if (id === undefined)
                    return fail('lore-lens/INVALID_INPUT', 'id is required');
                const fetch = params.fetch !== false;
                const result = await engine.ensureMail(id, { fetch, signal });
                let threadUpdated = false;
                if (params.fetchThread === true && result.summary !== undefined) {
                    const threadResult = await engine.ensureThread(result.summary.id, { fetchRemote: true, signal });
                    threadUpdated = threadResult.fetchedRemote;
                    void threadUpdated;
                }
                const mailResult = mailGetResultFromEngine(result, store);
                return ok(mailResult);
            }
            case 'thread.load': {
                const id = str(params.id, 500);
                if (id === undefined)
                    return fail('lore-lens/INVALID_INPUT', 'id is required');
                const result = await engine.ensureThread(id, { fetchRemote: params.fetchRemote !== false, signal });
                return ok({
                    thread: result.thread,
                    ...(result.error === undefined ? {} : { error: result.error }),
                    fetchedRemote: result.fetchedRemote,
                });
            }
            case 'series.review': {
                const id = str(params.id, 500);
                if (id === undefined)
                    return fail('lore-lens/INVALID_INPUT', 'id is required');
                const result = await engine.seriesReview(id, { fetchMissing: params.fetch === true, signal });
                if (result === undefined)
                    return fail('lore-lens/not-found', 'Mail not found');
                return ok(result);
            }
            case 'raw.get': {
                const id = str(params.id, 500);
                if (id === undefined)
                    return fail('lore-lens/INVALID_INPUT', 'id is required');
                const summary = store.getSummary(id);
                const parsed = await store.getParsedMail(id);
                const raw = await store.getRawMail(id);
                if (raw !== undefined) {
                    const result = {
                        id,
                        raw: raw.toString('utf8'),
                        available: true,
                        ...(parsed?.mime ? { mime: parsed.mime } : {}),
                        ...(parsed?.rawHeaders ? { headers: parsed.rawHeaders } : {}),
                        ...(summary?.source ? { source: summary.source } : {}),
                    };
                    return ok(result);
                }
                const result = {
                    id,
                    raw: '',
                    available: false,
                    archiveNote: parsed !== undefined
                        ? 'The data source did not provide the full raw RFC 5322 message for this mail; only parsed archive text is available locally.'
                        : 'The full raw message is not cached locally. Open the mail online to cache its raw message, or the data source may only expose archive metadata.',
                    ...(parsed?.rawHeaders ? { headers: parsed.rawHeaders } : {}),
                    ...(parsed?.mime ? { mime: parsed.mime } : {}),
                    ...(summary?.source ? { source: summary.source } : {}),
                };
                return ok(result);
            }
            case 'flags.set': {
                const kind = params.kind;
                const value = params.value !== false;
                if (kind !== 'favorite' && kind !== 'read' && kind !== 'watch')
                    return fail('lore-lens/INVALID_INPUT', 'kind must be favorite, read or watch');
                const ids = [];
                if (Array.isArray(params.ids)) {
                    for (const item of params.ids) {
                        if (typeof item === 'string' && item.trim() !== '')
                            ids.push(item.trim().slice(0, 500));
                        if (ids.length >= 5000)
                            break;
                    }
                }
                const single = str(params.id, 500);
                if (single !== undefined)
                    ids.push(single);
                if (ids.length === 0)
                    return fail('lore-lens/INVALID_INPUT', 'id or ids is required');
                store.setFlags(kind === 'read' ? 'read' : kind === 'watch' ? 'watch' : 'favorite', ids, value);
                return ok({ flags: store.getFlags(), ids });
            }
            case 'read.markAll': {
                const mode = params.mode === 'topic' || params.mode === 'mail' || params.mode === 'patch' ? params.mode : undefined;
                const readFilterValue = String(params.readFilter);
                const readFilter = ['all', 'patch', 'favorite', 'unread', 'watch'].includes(readFilterValue)
                    ? readFilterValue
                    : undefined;
                const ids = await engine.listMatchingIds({
                    ...(mode === undefined ? {} : { mode }),
                    query: str(params.query, 4000) ?? '',
                    ...(str(params.list, 160) === undefined ? {} : { list: str(params.list, 160) }),
                    ...(readFilter === undefined ? {} : { readFilter }),
                    ...(typeof params.savedViewId === 'string' ? { savedViewId: params.savedViewId } : {}),
                });
                store.setFlags('read', ids, true);
                return ok({ flags: store.getFlags(), count: ids.length });
            }
            case 'views.list': {
                return ok(store.listViews());
            }
            case 'views.save': {
                const name = str(params.name, 100);
                const query = typeof params.query === 'string' ? params.query.trim().slice(0, 4000) : undefined;
                if (name === undefined || query === undefined)
                    return fail('lore-lens/INVALID_INPUT', 'name and query are required');
                const mode = params.mode === 'topic' || params.mode === 'mail' || params.mode === 'patch' ? params.mode : undefined;
                const view = store.saveView({
                    ...(typeof params.id === 'string' && params.id.trim() !== '' ? { id: params.id.trim() } : {}),
                    name,
                    scope: typeof params.scope === 'string' ? params.scope.slice(0, 120) : undefined,
                    readFilter: ['all', 'favorite', 'patch', 'unread', 'watch'].includes(String(params.readFilter)) ? params.readFilter : undefined,
                    query,
                    ...(mode === undefined ? {} : { mode }),
                });
                return ok({ view, views: store.listViews() });
            }
            case 'views.remove': {
                const id = str(params.id, 120);
                if (id === undefined)
                    return fail('lore-lens/INVALID_INPUT', 'id is required');
                const removed = store.removeView(id);
                return ok({ removed, views: store.listViews() });
            }
            case 'ui.get': {
                return ok(store.getUi());
            }
            case 'ui.save': {
                return ok(store.updateUi(params));
            }
            case 'settings.get': {
                return ok(store.getSettings());
            }
            case 'settings.update': {
                const settings = store.updateSettings(params.settings ?? params);
                registry.update(settings);
                return ok({ settings, providers: registry.statuses() });
            }
            case 'providers.list': {
                return ok(registry.statuses());
            }
            case 'providers.probe': {
                const providerId = params.providerId;
                if (providerId !== 'lore-http' && providerId !== 'lore-nntp') {
                    return fail('lore-lens/INVALID_INPUT', 'providerId must be lore-http or lore-nntp');
                }
                if (isRecord(params.config)) {
                    // Probe a draft configuration without persisting it.
                    const current = store.getSettings();
                    const candidate = sanitizeSettingsInput({
                        ...current,
                        ...params.config,
                        http: { ...current.http, ...(isRecord(params.config.http) ? params.config.http : {}) },
                        nntp: { ...current.nntp, ...(isRecord(params.config.nntp) ? params.config.nntp : {}) },
                    }, current);
                    let probe;
                    if (providerId === 'lore-http') {
                        const { LoreHttpProvider } = await import('./providers/lore-http.js');
                        const provider = new LoreHttpProvider({
                            baseUrl: candidate.http.baseUrl,
                            userAgent: candidate.http.userAgent,
                            timeoutMs: candidate.http.timeoutMs,
                            minIntervalMs: candidate.http.minIntervalMs,
                            defaultList: candidate.watchedLists[0] ?? 'linux-block',
                        });
                        try {
                            probe = await provider.probe(signal);
                        }
                        finally {
                            provider.dispose();
                        }
                    }
                    else {
                        const { LoreNntpProvider } = await import('./providers/lore-nntp.js');
                        const provider = new LoreNntpProvider({
                            host: candidate.nntp.host,
                            port: candidate.nntp.port,
                            tls: candidate.nntp.tls,
                            timeoutMs: candidate.nntp.timeoutMs,
                            minIntervalMs: candidate.nntp.minIntervalMs,
                        });
                        try {
                            probe = await provider.probe(signal);
                        }
                        finally {
                            provider.dispose();
                        }
                    }
                    return ok({ probe, providers: registry.statuses() });
                }
                const probe = await registry.probe(providerId, signal);
                return ok({ probe, providers: registry.statuses() });
            }
            case 'models.list': {
                const result = await listAvailableModels(ctx);
                const settings = store.getSettings();
                return ok({
                    ...result,
                    ...(settings.aiProvider && settings.aiModel ? { configured: { provider: settings.aiProvider, model: settings.aiModel } } : {}),
                });
            }
            case 'search.remote': {
                const query = str(params.query, 4000);
                if (query === undefined)
                    return fail('lore-lens/INVALID_INPUT', 'query is required');
                const lists = Array.isArray(params.lists)
                    ? params.lists.filter((item) => typeof item === 'string')
                    : undefined;
                const result = await engine.remoteSearch({
                    query,
                    ...(lists === undefined ? {} : { lists }),
                    ...(num(params.offset) === undefined ? {} : { offset: num(params.offset) }),
                    ...(num(params.limit) === undefined ? {} : { limit: num(params.limit) }),
                    signal,
                });
                return ok(result);
            }
            case 'cache.stats': {
                return ok(await store.cacheStats());
            }
            case 'cache.clear': {
                const scope = params.scope;
                if (scope !== 'all' && scope !== 'mails' && scope !== 'ai') {
                    return fail('lore-lens/INVALID_INPUT', 'scope must be all, mails or ai');
                }
                await store.clearCache(scope);
                return ok({ scope, cache: await store.cacheStats(), sync: engine.status() });
            }
            case 'data.open': {
                try {
                    await openInFileManager(store.dataDir);
                    return ok({ path: store.dataDir });
                }
                catch (error) {
                    return fail('lore-lens/open-failed', error instanceof Error ? error.message : String(error));
                }
            }
            case 'export.mbox': {
                const id = str(params.id, 500);
                if (id === undefined)
                    return fail('lore-lens/INVALID_INPUT', 'id is required');
                const scope = params.scope;
                if (scope !== 'thread' && scope !== 'series') {
                    return fail('lore-lens/INVALID_INPUT', 'scope must be thread or series');
                }
                let ids;
                if (scope === 'thread') {
                    const result = await engine.ensureThread(id, { fetchRemote: true, signal });
                    const flat = result.thread?.flat.map((node) => node.summary) ?? [];
                    ids = flat.length > 0 ? flat.map((summary) => summary.id) : [id];
                }
                else {
                    const parts = store.seriesPartsFor(id);
                    ids = parts.length > 0 ? parts.map((part) => part.id) : [id];
                }
                ids = [...new Set(ids.map((value) => value.trim()).filter(Boolean))];
                const cap = 200;
                if (ids.length > cap)
                    ids = ids.slice(0, cap);
                const entries = [];
                let missing = 0;
                let bytes = 0;
                const maxBytes = 18 * 1024 * 1024;
                for (const mailId of ids) {
                    signal?.throwIfAborted();
                    const ensured = await engine.ensureMail(mailId, { fetch: true, signal });
                    const raw = await store.getRawMail(mailId);
                    if (raw === undefined) {
                        missing += 1;
                        continue;
                    }
                    const text = raw.toString('utf8');
                    bytes += Buffer.byteLength(text);
                    if (bytes > maxBytes) {
                        return fail('lore-lens/too-large', 'Exported mbox exceeds the size limit');
                    }
                    entries.push({
                        raw: text,
                        from: ensured.summary.fromEmail,
                        date: ensured.summary.date,
                    });
                }
                if (entries.length === 0) {
                    return fail('lore-lens/not-found', 'No cached source mail available to export');
                }
                return ok({
                    content: buildMbox(entries),
                    count: entries.length,
                    missing,
                    scope,
                });
            }
            case 'b4.run': {
                const dir = str(params.dir, 4096);
                const mailId = str(params.id, 500);
                const command = params.command;
                if (dir === undefined)
                    return fail('lore-lens/INVALID_INPUT', 'dir is required');
                if (mailId === undefined)
                    return fail('lore-lens/INVALID_INPUT', 'id is required');
                if (typeof command !== 'string' || !B4_RUN_COMMANDS.includes(command)) {
                    return fail('lore-lens/INVALID_INPUT', 'command must be mbox, am or shazam');
                }
                const confirm = params.confirm === true;
                if (params.previewOnly === true) {
                    const cwdError = await resolveWorkingDirectory(dir).catch((error) => error);
                    if (cwdError instanceof Error)
                        return fail('lore-lens/INVALID_INPUT', cwdError.message);
                    if (!MUTATING_B4_COMMANDS.includes(command)) {
                        return ok({ requiresConfirm: false });
                    }
                    try {
                        const repo = await checkGitRepo(dir, signal);
                        return ok({ requiresConfirm: true, clean: repo.clean, detail: repo.detail });
                    }
                    catch (error) {
                        return fail(error instanceof B4RunError ? error.code : 'lore-lens/run-failed', error instanceof Error ? error.message : String(error));
                    }
                }
                try {
                    const result = await runB4({
                        dir,
                        command: command,
                        messageId: mailId,
                        confirm,
                        signal,
                    });
                    return ok(result);
                }
                catch (error) {
                    if (error instanceof B4RunError)
                        return fail(error.code, error.message);
                    return fail('lore-lens/run-failed', error instanceof Error ? error.message : String(error));
                }
            }
            case 'series.check': {
                const mailId = str(params.id, 500);
                const dir = str(params.dir, 4096);
                if (mailId === undefined)
                    return fail('lore-lens/INVALID_INPUT', 'id is required');
                if (dir === undefined)
                    return fail('lore-lens/INVALID_INPUT', 'dir is required');
                try {
                    const parts = store.seriesPartsFor(mailId);
                    const ids = parts.length > 0 ? parts.map((part) => part.id) : [mailId];
                    if (ids.length > 200)
                        return fail('lore-lens/too-large', 'Series has too many patches');
                    const patches = [];
                    let baseCommit;
                    for (const partId of ids) {
                        signal?.throwIfAborted();
                        const ensured = await engine.ensureMail(partId, { fetch: true, signal });
                        const parsed = ensured.mail ?? (await store.getParsedMail(partId));
                        if (parsed === undefined)
                            continue;
                        const trailers = parsed.patch?.trailers ?? {};
                        const base = trailers['Base-commit'] ?? trailers['base-commit'];
                        if (baseCommit === undefined && base && /^[0-9a-f]{7,40}$/i.test(base[0])) {
                            baseCommit = base[0];
                        }
                        if (parsed.patch?.isPatch && parsed.patch.diffText.trim() !== '') {
                            patches.push({
                                id: parsed.id,
                                subject: parsed.subject,
                                diffText: parsed.patch.diffText,
                            });
                        }
                    }
                    const result = await checkSeriesApplies({
                        dir,
                        patches,
                        ...(baseCommit === undefined ? {} : { baseCommit }),
                        signal,
                    });
                    return ok(result);
                }
                catch (error) {
                    if (error instanceof B4RunError)
                        return fail(error.code, error.message);
                    return fail('lore-lens/run-failed', error instanceof Error ? error.message : String(error));
                }
            }
            case 'git.info': {
                const dir = str(params.dir, 4096);
                if (dir === undefined)
                    return fail('lore-lens/INVALID_INPUT', 'dir is required');
                const baseCommit = typeof params.baseCommit === 'string' && params.baseCommit.trim() !== ''
                    ? params.baseCommit.trim()
                    : undefined;
                try {
                    return ok(await getGitInfo({
                        dir,
                        ...(baseCommit === undefined ? {} : { baseCommit }),
                        signal,
                    }));
                }
                catch (error) {
                    if (error instanceof B4RunError)
                        return fail(error.code, error.message);
                    return fail('lore-lens/run-failed', error instanceof Error ? error.message : String(error));
                }
            }
            case 'mail.series': {
                const id = str(params.id, 500);
                if (id === undefined)
                    return fail('lore-lens/INVALID_INPUT', 'id is required');
                return ok({ seriesParts: store.seriesPartsFor(id), revisions: store.revisionsFor(id) ?? null });
            }
            case 'versions.refresh': {
                const id = str(params.id, 500);
                if (id === undefined)
                    return fail('lore-lens/INVALID_INPUT', 'id is required');
                const result = await engine.refreshRevisions(id, { signal });
                if (result === undefined)
                    return fail('lore-lens/not-found', 'Mail not found');
                return ok({
                    revisions: result.revisions ?? null,
                    seriesParts: result.seriesParts,
                    hits: result.hits,
                    lists: result.lists,
                    errors: result.errors,
                });
            }
            case 'flags.resolve': {
                const ids = Array.isArray(params.ids) ? params.ids.filter((item) => typeof item === 'string') : [];
                const result = {};
                for (const id of ids) {
                    const key = normalizeMsgIdKey(id);
                    result[id] = {
                        favorite: store.isFavorite(key),
                        cached: store.getSummary(key) !== undefined,
                    };
                }
                return ok(result);
            }
            default:
                return fail('lore-lens/UNKNOWN_METHOD', `Unknown method: ${method}`);
        }
    }
    catch (error) {
        if (isAbortLike(error))
            return fail('lore-lens/aborted', 'Request aborted');
        return describeError(error);
    }
}
