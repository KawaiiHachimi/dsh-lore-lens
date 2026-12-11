import { LoreCatalog } from '../catalog.js';
import { normalizeMsgIdKey } from '../mail/encoding.js';
import { parseRawMail, splitMbox } from '../mail/parser.js';
import { ProviderError, isAbortLike } from '../providers/types.js';
import { revisionSearchQuery } from '../mail/series.js';
import { collectListFilters, evaluateQuery, hasRemoteSupportedTerms, parseQuery, translateForLore } from '../search/query.js';
const ACTIVE_STATES = ['patch', 'rfc', 'pull'];
void ACTIVE_STATES;
function reviewLists(trailers) {
    const source = trailers ?? {};
    const values = (name) => {
        const key = Object.keys(source).find((candidate) => candidate.toLowerCase() === name);
        return key === undefined ? [] : [...source[key]];
    };
    return {
        reviewedBy: values('reviewed-by'),
        ackedBy: values('acked-by'),
        testedBy: values('tested-by'),
        signedOffBy: values('signed-off-by'),
    };
}
function encodeCursor(date, key) {
    return Buffer.from(JSON.stringify({ d: date, k: key }), 'utf8').toString('base64url');
}
function decodeCursor(cursor) {
    if (!cursor)
        return undefined;
    try {
        const parsed = JSON.parse(Buffer.from(cursor, 'base64url').toString('utf8'));
        if (typeof parsed.d === 'number' && typeof parsed.k === 'string')
            return { d: parsed.d, k: parsed.k };
    }
    catch {
        // ignore invalid cursor
    }
    return undefined;
}
function isPatchLike(summary) {
    return summary.isPatch || summary.isCover || summary.type === 'patch' || summary.type === 'rfc' || summary.type === 'pull' || summary.hasDiff === true;
}
function mergeThreadCount(store, summaryId) {
    const view = store.threadViewFor(summaryId);
    return view?.count ?? 1;
}
export class SyncEngine {
    catalog;
    store;
    registry;
    running = false;
    phase = 'idle';
    activeSync;
    disposed = false;
    rotation = 0;
    lastErrors = [];
    olderLock = Promise.resolve();
    constructor(options) {
        this.store = options.store;
        this.catalog = new LoreCatalog(options.store);
        this.registry = options.registry;
    }
    status() {
        const status = this.store.getSyncStatus(this.running, this.phase);
        return status;
    }
    allowedLists(queryLists) {
        const settings = this.store.getSettings();
        const allowed = new Set(settings.watchedLists);
        for (const list of queryLists)
            allowed.add(list);
        return allowed;
    }
    providerOrderForList(list) {
        const order = this.registry.order();
        const cursor = this.store.getCursor(list);
        if (cursor !== undefined && order.includes(cursor.providerId)) {
            return [cursor.providerId, ...order.filter(id => id !== cursor.providerId)];
        }
        return order;
    }
    async syncNow(options = {}) {
        if (this.running && this.activeSync !== undefined) {
            return this.activeSync;
        }
        const promise = this.performSync(options);
        this.activeSync = promise;
        try {
            return await promise;
        }
        finally {
            this.activeSync = undefined;
        }
    }
    async performSync(options) {
        if (this.disposed) {
            return { ok: false, fetched: 0, newCount: 0, errors: ['engine disposed'], status: this.status() };
        }
        this.running = true;
        this.phase = 'syncing';
        const settings = this.store.getSettings();
        const lists = (options.lists && options.lists.length > 0 ? options.lists : settings.watchedLists)
            .map(list => list.trim().toLowerCase())
            .filter(Boolean);
        const errors = [];
        let fetched = 0;
        let newCount = 0;
        const perListNew = {};
        let rateLimited = false;
        const signal = options.signal;
        try {
            for (const list of lists) {
                if (signal?.aborted)
                    break;
                this.phase = `syncing ${list}`;
                const order = this.providerOrderForList(list);
                if (order.length === 0) {
                    errors.push(`${list}: no provider enabled`);
                    continue;
                }
                const cursor = this.store.getCursor(list);
                const hasValidCursor = cursor !== undefined && cursor.providerId !== undefined;
                try {
                    if (!hasValidCursor) {
                        // Initial backfill through the provider's older() paging endpoint.
                        const result = await this.registry.run(provider => provider.older(list, undefined, settings.initialPageSize, signal), { signal, only: order });
                        const items = result.value.items;
                        const inserted = this.store.upsertSummaries(items, { pending: false });
                        fetched += items.length;
                        this.store.setCursor(list, {
                            providerId: result.providerId,
                            ...(result.value.cursor === undefined ? {} : { cursor: result.value.cursor }),
                            done: result.value.done,
                            updatedAt: Date.now(),
                        });
                        void inserted;
                    }
                    else {
                        // Incremental sync from the recent feed / overview, without moving existing items.
                        const result = await this.registry.run(provider => provider.recent(list, { limit: Math.min(50, settings.pageSize) }, signal), { signal, only: order });
                        const items = result.value;
                        const newItems = [];
                        for (const item of items) {
                            const key = normalizeMsgIdKey(item.id);
                            if (key && this.store.getSummary(key) === undefined)
                                newItems.push(item);
                        }
                        this.store.upsertSummaries(items, { pending: newItems.length > 0 });
                        if (newItems.length > 0) {
                            const ids = newItems.map(item => item.id);
                            perListNew[list] = (perListNew[list] ?? 0) + newItems.length;
                            newCount += newItems.length;
                            this.store.markPending(ids, perListNew);
                        }
                        const record = this.store.getCursor(list);
                        if (record !== undefined) {
                            const maxSeq = items.reduce((max, item) => Math.max(max, item.msgNumber ?? 0), record.lastSeq ?? 0);
                            this.store.setCursor(list, { ...record, lastSeq: maxSeq || undefined, updatedAt: Date.now() });
                        }
                        fetched += items.length;
                    }
                }
                catch (error) {
                    if (isAbortLike(error)) {
                        errors.push(`${list}: aborted`);
                        break;
                    }
                    const providerError = error instanceof ProviderError ? error : undefined;
                    if (providerError?.kind === 'rate_limited')
                        rateLimited = true;
                    const message = error instanceof Error ? error.message : String(error);
                    errors.push(`${list}: ${message}`);
                }
            }
            if (signal?.aborted) {
                this.store.setSyncMeta({ lastSyncAt: Date.now(), lastError: errors.join(' | '), rateLimited });
            }
            else {
                this.store.setSyncMeta({ lastSyncAt: Date.now(), lastError: errors.join(' | '), rateLimited });
            }
            this.lastErrors = errors;
            await this.store.saveIndex();
            const result = {
                ok: errors.length === 0,
                fetched,
                newCount,
                errors,
                status: this.status(),
            };
            return result;
        }
        finally {
            this.running = false;
            this.phase = 'idle';
            this.activeSync = undefined;
        }
    }
    /** Extend local history by fetching one older page for up to `maxFetches` watched lists. */
    async extendOlder(options = {}) {
        const previous = this.olderLock;
        let release;
        this.olderLock = new Promise((resolve) => {
            release = resolve;
        });
        try {
            await previous;
            if (options.signal?.aborted) {
                const error = new Error('Request aborted');
                error.name = 'AbortError';
                throw error;
            }
            return await this.extendOlderUnlocked(options);
        }
        finally {
            release();
        }
    }
    async extendOlderUnlocked(options = {}) {
        const settings = this.store.getSettings();
        const lists = (options.lists && options.lists.length > 0 ? options.lists : settings.watchedLists).filter(Boolean);
        const candidates = lists.filter(list => {
            const cursor = this.store.getCursor(list);
            return cursor !== undefined && !cursor.done;
        });
        if (candidates.length === 0) {
            return { fetched: 0, errors: [], hasMore: false };
        }
        const maxFetches = options.maxFetches ?? 1;
        let fetched = 0;
        const errors = [];
        let attempts = 0;
        while (attempts < maxFetches && candidates.length > 0) {
            const index = this.rotation % candidates.length;
            const list = candidates[index];
            this.rotation = (this.rotation + 1) % Math.max(1, candidates.length);
            const cursor = this.store.getCursor(list);
            if (cursor === undefined || cursor.done) {
                candidates.splice(index, 1);
                continue;
            }
            const order = this.providerOrderForList(list);
            if (order.length === 0) {
                errors.push(list + ': no provider enabled');
                candidates.splice(index, 1);
                continue;
            }
            attempts += 1;
            this.phase = `loading older ${list}`;
            try {
                const result = await this.registry.run(provider => provider.older(list, cursor.providerId === provider.id ? cursor.cursor : undefined, settings.pageSize, options.signal), { signal: options.signal, only: order });
                const items = result.value.items;
                this.store.upsertSummaries(items, { pending: false });
                fetched += items.length;
                this.store.setCursor(list, {
                    providerId: result.providerId,
                    ...(result.value.cursor === undefined ? {} : { cursor: result.value.cursor }),
                    done: result.value.done,
                    updatedAt: Date.now(),
                });
                if (items.length === 0 && result.value.done) {
                    // remove from candidates on next loop naturally
                }
            }
            catch (error) {
                if (isAbortLike(error))
                    break;
                const message = error instanceof Error ? error.message : String(error);
                errors.push(`${list}: ${message}`);
                if (errors.length >= 2)
                    break;
            }
        }
        if (fetched > 0) {
            await this.store.saveIndex();
        }
        const hasMore = candidates.some(list => {
            const cursor = this.store.getCursor(list);
            return cursor !== undefined && !cursor.done;
        }) || this.store.getSyncState().pendingNew.length > 0;
        return { fetched, errors, hasMore };
    }
    listHasMoreProviderData(queryLists, explicitList) {
        const lists = explicitList ? [explicitList] : [...this.allowedLists(queryLists)];
        for (const list of lists) {
            const cursor = this.store.getCursor(list);
            if (cursor !== undefined && !cursor.done)
                return true;
        }
        return false;
    }
    async listQuery(request, signal) {
        const settings = this.store.getSettings();
        let queryText = (request.query ?? '').trim();
        if (request.savedViewId) {
            const view = this.store.listViews().find(item => item.id === request.savedViewId);
            if (view)
                queryText = view.query;
        }
        const ast = parseQuery(queryText);
        const queryLists = collectListFilters(ast);
        const explicitList = request.list?.trim().toLowerCase() || undefined;
        const allowed = this.allowedLists(queryLists);
        if (explicitList)
            allowed.add(explicitList);
        const mode = request.mode || settings.listMode;
        const limit = Math.max(1, Math.min(request.limit ?? settings.pageSize, 200));
        const hideBots = settings.hideBots === true;
        const watchMatch = this.watchMatcher();
        const filterSummaries = () => {
            const all = this.store.allSummaries();
            const filtered = all.filter(summary => {
                if (explicitList && explicitList !== 'all' && summary.list.toLowerCase() !== explicitList)
                    return false;
                if (summary.pending && !request.includeNew)
                    return false;
                if (hideBots && (summary.isBot || summary.type === 'ci'))
                    return false;
                if (request.readFilter === 'favorite' && !this.store.isFavorite(summary.id))
                    return false;
                if (request.readFilter === 'patch' && !isPatchLike(summary))
                    return false;
                if (request.readFilter === 'unread' && this.store.isRead(summary.id))
                    return false;
                if (request.readFilter === 'watch' && !watchMatch(summary))
                    return false;
                if (mode === 'patch' && !isPatchLike(summary))
                    return false;
                return evaluateQuery(ast, summary, {
                    now: Date.now(),
                    isFavorite: id => this.store.isFavorite(id),
                    isRead: id => this.store.isRead(id),
                });
            });
            return filtered;
        };
        const cutoff = decodeCursor(request.cursor);
        const afterCursor = (date, key) => !cutoff || date < cutoff.d || (date === cutoff.d && key.localeCompare(cutoff.k) > 0);
        const cachedPage = () => {
            const summaries = filterSummaries();
            if (mode === 'mail') {
                const sorted = summaries.filter(mail => afterCursor(mail.date, mail.id))
                    .sort((a, b) => b.date - a.date || a.id.localeCompare(b.id));
                const items = sorted.slice(0, limit).map((summary) => ({
                    kind: 'mail', summary, favorite: this.store.isFavorite(summary.id),
                    replyCount: this.store.replyCount(summary.id), isReply: Boolean(summary.inReplyTo),
                }));
                return { items, more: sorted.length > limit, count: summaries.length };
            }
            const topics = this.buildTopics(summaries).filter(topic => afterCursor(topic.date, topic.key))
                .sort((a, b) => b.date - a.date || a.key.localeCompare(b.key));
            return { items: topics.slice(0, limit), more: topics.length > limit, count: summaries.length };
        };
        let page = cachedPage();
        let olderError;
        if (request.loadOlder && page.items.length < limit && this.listHasMoreProviderData(queryLists, explicitList)) {
            const extension = await this.extendOlder({ lists: explicitList ? [explicitList] : [...allowed], maxFetches: 2, signal });
            if (extension.fetched)
                page = cachedPage();
            if (extension.errors.length) {
                this.lastErrors = extension.errors;
                olderError = extension.errors.join(' | ');
            }
        }
        const { items, more: globalMoreLocal } = page;
        if (request.readFilter === 'favorite') {
            for (const item of items) {
                const anchor = item.kind === 'mail' ? item.summary :
                    item.memberIds?.filter((id) => this.store.isFavorite(id)).map((id) => this.store.getSummary(id))
                        .find((m) => m?.isPatch);
                if (anchor)
                    item.activity = this.store.favoriteSeriesActivity(anchor, hideBots);
            }
        }
        const lastItem = items[items.length - 1];
        const providerMore = this.listHasMoreProviderData(queryLists, explicitList);
        let nextCursor = providerMore && cutoff ? request.cursor ?? null : null;
        if (lastItem !== undefined) {
            if (lastItem.kind === 'mail') {
                if (globalMoreLocal || providerMore)
                    nextCursor = encodeCursor(lastItem.summary.date, lastItem.summary.id);
            }
            else {
                if (globalMoreLocal || providerMore)
                    nextCursor = encodeCursor(lastItem.date, lastItem.key);
            }
        }
        const listCounts = {};
        for (const summary of this.store.allSummaries()) {
            if (!summary.list)
                continue;
            const key = summary.list.toLowerCase();
            listCounts[key] = (listCounts[key] ?? 0) + 1;
        }
        return {
            items,
            nextCursor,
            hasMore: globalMoreLocal || providerMore,
            localCount: page.count,
            totalMatched: page.count,
            pendingNew: this.store.pendingCount(),
            listCounts,
            ...(olderError ? { olderError } : {}),
        };
    }
    async listMatchingIds(request) {
        const settings = this.store.getSettings();
        let queryText = (request.query ?? '').trim();
        if (request.savedViewId) {
            const view = this.store.listViews().find(item => item.id === request.savedViewId);
            if (view)
                queryText = view.query;
        }
        const ast = parseQuery(queryText);
        const explicitList = request.list?.trim().toLowerCase() || undefined;
        const mode = request.mode || settings.listMode;
        const hideBots = settings.hideBots === true;
        const watchMatch = this.watchMatcher();
        return this.store.allSummaries().filter(summary => {
            if (explicitList && summary.list.toLowerCase() !== explicitList)
                return false;
            if (summary.pending && !request.includeNew)
                return false;
            if (hideBots && (summary.isBot || summary.type === 'ci'))
                return false;
            if (request.readFilter === 'favorite' && !this.store.isFavorite(summary.id))
                return false;
            if (request.readFilter === 'patch' && !isPatchLike(summary))
                return false;
            if (request.readFilter === 'unread' && this.store.isRead(summary.id))
                return false;
            if (request.readFilter === 'watch' && !watchMatch(summary))
                return false;
            if (mode === 'patch' && !isPatchLike(summary))
                return false;
            return evaluateQuery(ast, summary, {
                now: Date.now(),
                isFavorite: id => this.store.isFavorite(id),
                isRead: id => this.store.isRead(id),
            });
        }).map(summary => summary.id);
    }
    buildTopics(summaries) {
        const groups = new Map();
        for (const summary of summaries) {
            const rootId = this.store.rootId(summary.id);
            const rootSummary = this.store.getSummary(rootId);
            const rootIsReply = rootSummary?.isCover || rootSummary?.isPatch;
            let groupKey;
            if (summary.seriesKey) {
                groupKey = summary.seriesKey;
            }
            else if (rootSummary?.seriesKey && rootIsReply) {
                groupKey = rootSummary.seriesKey;
            }
            else {
                groupKey = `thread:${normalizeMsgIdKey(rootId)}`;
            }
            const list = groups.get(groupKey) ?? [];
            list.push(summary);
            groups.set(groupKey, list);
        }
        const topics = [];
        for (const [groupKey, groupMails] of groups) {
            const seriesKey = groupKey.startsWith('series:') ? groupKey : undefined;
            const seriesParts = seriesKey ? this.store.seriesPartsFor(groupMails[0]?.id ?? '') : [];
            const seriesGroup = seriesKey ? this.store.seriesGroupFor(groupMails[0]?.id ?? '') : undefined;
            const cover = seriesParts.find(part => part.isCover)
                ?? (seriesGroup?.coverId ? this.store.getSummary(seriesGroup.coverId) : undefined);
            // Determine thread root: prefer cover for series, else root of first mail.
            const firstId = groupMails[0]?.id ?? '';
            const rootId = seriesKey
                ? (cover?.id ?? this.store.seriesGroupFor(firstId)?.rootIds[0] ?? this.store.rootId(firstId))
                : this.store.rootId(firstId);
            const rootSummary = this.store.getSummary(rootId);
            const latest = [...groupMails].sort((a, b) => b.date - a.date || a.id.localeCompare(b.id))[0];
            const representative = cover ?? rootSummary ?? latest;
            const allThreadIds = new Set();
            const roots = new Set(groupMails.map(mail => this.store.rootId(mail.id)));
            for (const root of roots) {
                const view = this.store.threadViewFor(root);
                if (view)
                    for (const node of view.flat)
                        allThreadIds.add(node.id);
            }
            for (const part of seriesParts)
                allThreadIds.add(part.id);
            const partIdSet = new Set(seriesParts.map(part => normalizeMsgIdKey(part.id)));
            const relatedKeys = new Set([...allThreadIds].map(normalizeMsgIdKey));
            const replyCount = seriesParts.length > 0
                ? [...relatedKeys].filter(id => !partIdSet.has(id)).length
                : Math.max(0, relatedKeys.size - 1);
            const messageCount = Math.max(groupMails.length, allThreadIds.size);
            const filesSet = new Set();
            let additions = 0;
            let deletions = 0;
            const coverStats = cover && (cover.additions !== undefined || cover.deletions !== undefined) ? cover : undefined;
            for (const part of seriesParts.length > 0 ? seriesParts : groupMails) {
                for (const file of part.files ?? [])
                    filesSet.add(file);
                if (coverStats === undefined) {
                    additions += part.additions ?? 0;
                    deletions += part.deletions ?? 0;
                }
            }
            if (coverStats !== undefined) {
                additions = coverStats.additions ?? 0;
                deletions = coverStats.deletions ?? 0;
            }
            const sortedMessages = [...(seriesParts.length > 0 ? [...new Map([...groupMails, ...seriesParts].map(m => [normalizeMsgIdKey(m.id), m])).values()] : groupMails)]
                .sort((a, b) => b.date - a.date || a.id.localeCompare(b.id));
            const parts = seriesParts.length > 0
                ? [...seriesParts].sort((a, b) => (a.patchIndex ?? 0) - (b.patchIndex ?? 0) || a.date - b.date)
                : undefined;
            const favorite = sortedMessages.some(mail => this.store.isFavorite(mail.id));
            const type = representative.type;
            const displaySubject = representative.isCover || !parts ? representative.baseSubject || representative.subject : (cover?.baseSubject || representative.baseSubject || representative.subject);
            const topic = {
                kind: 'topic',
                key: groupKey,
                memberIds: [...new Set([...relatedKeys, ...groupMails.map(m => normalizeMsgIdKey(m.id))])],
                subject: representative.subject || displaySubject,
                baseSubject: displaySubject,
                list: representative.list,
                fromName: representative.fromName,
                fromEmail: representative.fromEmail,
                date: latest?.date ?? representative.date,
                type,
                isPatch: representative.isPatch || parts?.some(part => part.isPatch) === true,
                ...(representative.patchVersion === undefined ? {} : { patchVersion: representative.patchVersion }),
                ...(representative.patchIndex === undefined ? {} : { patchIndex: representative.patchIndex }),
                ...(representative.patchTotal === undefined ? {} : { patchTotal: representative.patchTotal }),
                replyCount: Math.max(0, replyCount),
                messageCount: Math.max(1, messageCount),
                hasPatch: sortedMessages.some(isPatchLike) || seriesParts.length > 0,
                favorite,
                ...(representative.isBot ? { isBot: true } : {}),
                latestId: latest?.id ?? representative.id,
                rootId: representative.id,
                ...(filesSet.size > 0 ? { files: [...filesSet].slice(0, 40), fileCount: filesSet.size } : {}),
                ...(additions > 0 || deletions > 0 ? { additions, deletions } : {}),
                ...(representative.excerpt ? { excerpt: representative.excerpt } : latest?.excerpt ? { excerpt: latest.excerpt } : {}),
                messages: sortedMessages.slice(0, 30),
                ...(parts === undefined ? {} : { parts: parts.slice(0, 60) }),
            };
            topics.push(topic);
        }
        return topics;
    }
    watchMatcher() {
        const keys = new Set(Object.keys(this.store.getFlags().watch ?? {}).map((key) => key.toLowerCase()));
        if (keys.size === 0)
            return () => false;
        const roots = new Set();
        const series = new Set();
        for (const summary of this.store.allSummaries()) {
            if (!keys.has(normalizeMsgIdKey(summary.id)))
                continue;
            roots.add(normalizeMsgIdKey(this.store.rootId(summary.id)));
            if (summary.seriesKey)
                series.add(summary.seriesKey);
        }
        return (summary) => {
            if (keys.has(normalizeMsgIdKey(summary.id)))
                return true;
            if (roots.has(normalizeMsgIdKey(this.store.rootId(summary.id))))
                return true;
            return Boolean(summary.seriesKey && series.has(summary.seriesKey));
        };
    }
    async ensureMail(id, options = {}) {
        const fetch = options.fetch !== false;
        const summary = this.store.getSummary(id);
        const key = normalizeMsgIdKey(id);
        if (summary === undefined) {
            // Try raw cross-list fetch even for an unknown message-id.
            if (!fetch) {
                return { summary: { id, list: '', subject: id, baseSubject: id, fromName: '', fromEmail: '', date: 0, references: [], source: 'archive', type: 'discuss', isPatch: false, isCover: false }, cached: false, error: 'Message not found in local cache' };
            }
            try {
                const result = await this.registry.fetchRaw('', id, options.signal);
                const mail = parseRawMail(result.value.bytes, {
                    list: '',
                    source: result.providerId,
                });
                const saved = await this.store.upsertParsedMail(mail, result.value.bytes);
                return { summary: saved, mail, cached: false, providerId: result.providerId };
            }
            catch (error) {
                if (isAbortLike(error))
                    throw error;
                const message = error instanceof Error ? error.message : String(error);
                return { summary: this.store.getSummary(key) ?? { id, list: '', subject: id, baseSubject: id, fromName: '', fromEmail: '', date: 0, references: [], source: 'archive', type: 'discuss', isPatch: false, isCover: false }, cached: false, error: message, errorKind: error instanceof ProviderError ? error.kind : 'unknown' };
            }
        }
        const cachedMail = await this.store.getParsedMail(id);
        if (cachedMail !== undefined) {
            return { summary: this.store.getSummary(id) ?? summary, mail: cachedMail, cached: true };
        }
        if (!fetch) {
            return { summary, cached: false };
        }
        const rawOnDisk = await this.store.getRawMail(id);
        if (rawOnDisk !== undefined) {
            try {
                const mail = parseRawMail(rawOnDisk, { list: summary.list === 'all' ? '' : summary.list, source: summary.source, idFallback: summary.id, dateFallback: summary.date });
                const saved = await this.store.upsertParsedMail(mail);
                return { summary: saved, mail, cached: true };
            }
            catch (error) {
                return { summary, cached: false, error: `Failed to parse cached raw mail: ${error instanceof Error ? error.message : String(error)}`, errorKind: 'parse' };
            }
        }
        try {
            const result = await this.registry.fetchRaw(summary.list, summary.id, options.signal);
            const mail = parseRawMail(result.value.bytes, {
                list: summary.list === 'all' ? '' : summary.list,
                source: result.providerId,
                idFallback: summary.id,
                dateFallback: summary.date,
                msgNumber: summary.msgNumber,
            });
            const saved = await this.store.upsertParsedMail(mail, result.value.bytes);
            return { summary: saved, mail, cached: false, providerId: result.providerId };
        }
        catch (error) {
            if (isAbortLike(error))
                throw error;
            const message = error instanceof Error ? error.message : String(error);
            return {
                summary,
                cached: false,
                error: message,
                errorKind: error instanceof ProviderError ? error.kind : 'unknown',
            };
        }
    }
    async seriesReview(id, options = {}) {
        const initial = this.store.getSummary(id);
        if (initial !== undefined && options.fetchMissing) {
            await this.ensureThread(id, { fetchRemote: true, ...(options.signal === undefined ? {} : { signal: options.signal }) }).catch(() => undefined);
        }
        const summary = this.store.getSummary(id) ?? initial;
        if (summary === undefined)
            return undefined;
        const seriesParts = this.store.seriesPartsFor(id);
        const summaries = seriesParts.length > 0 ? seriesParts : [summary];
        const parts = [];
        const errors = [];
        let missing = 0;
        for (const part of summaries) {
            if (options.signal?.aborted) {
                const error = new Error('Request aborted');
                error.name = 'AbortError';
                throw error;
            }
            let parsed = await this.store.getParsedMail(part.id);
            if (parsed === undefined && options.fetchMissing) {
                const fetched = await this.ensureMail(part.id, { fetch: true, signal: options.signal });
                parsed = fetched.mail;
                if (fetched.error !== undefined)
                    errors.push(`${part.id}: ${fetched.error}`);
            }
            if (parsed === undefined)
                missing += 1;
            const reviews = reviewLists(parsed?.patch?.trailers);
            parts.push({
                id: part.id,
                subject: part.subject,
                baseSubject: part.baseSubject,
                isCover: part.isCover,
                isPatch: part.isPatch,
                ...(part.patchIndex === undefined ? {} : { patchIndex: part.patchIndex }),
                ...(part.patchTotal === undefined ? {} : { patchTotal: part.patchTotal }),
                ...(part.patchVersion === undefined ? {} : { patchVersion: part.patchVersion }),
                author: part.fromName || part.fromEmail,
                authorEmail: part.fromEmail,
                date: part.date,
                fetched: parsed !== undefined || part.fetched === true,
                ...reviews,
                replyCount: this.store.replyCount(part.id),
            });
        }
        const cover = parts.find((part) => part.isCover);
        return {
            ...(summary.seriesKey ? { seriesKey: summary.seriesKey } : {}),
            baseSubject: cover?.baseSubject || summary.baseSubject || summary.subject,
            ...(summary.patchVersion === undefined ? {} : { version: summary.patchVersion }),
            parts,
            missing,
            ...(errors.length > 0 ? { errors } : {}),
        };
    }
    async refreshRevisions(id, options = {}) {
        const summary = this.store.getSummary(id);
        if (summary === undefined)
            return undefined;
        const query = revisionSearchQuery(summary);
        if (query === '')
            return { seriesParts: this.store.seriesPartsFor(id), hits: 0, lists: [], errors: [] };
        // Same series revisions can live on different archives or be cross-posted only to one list.
        const lists = ['all'];
        const result = await this.remoteSearch({
            query,
            lists,
            limit: 100,
            ...(options.signal === undefined ? {} : { signal: options.signal }),
        });
        return {
            ...(this.store.revisionsFor(id) === undefined ? {} : { revisions: this.store.revisionsFor(id) }),
            seriesParts: this.store.seriesPartsFor(id),
            hits: result.items.length,
            lists,
            errors: result.error === undefined ? [] : [result.error],
        };
    }
    async ensureThread(id, options = {}) {
        let thread = this.store.threadViewFor(id);
        let fetchedRemote = false;
        let error;
        const summary = this.store.getSummary(id);
        if (options.fetchRemote !== false && summary !== undefined) {
            const providerHasThread = this.registry.order().some(providerId => {
                const provider = this.registry.getProvider(providerId);
                return provider?.capabilities.fullThread === true;
            });
            if (providerHasThread) {
                try {
                    const result = await this.registry.fetchThread(summary.list, summary.id, options.signal);
                    const messages = splitMbox(result.value);
                    const cap = 400;
                    const selected = messages.length > cap ? messages.slice(messages.length - cap) : messages;
                    let parsedCount = 0;
                    for (const messageBytes of selected) {
                        try {
                            // Strip mbox From_ envelope line before storing raw mail.
                            let cleaned = messageBytes;
                            if (/^From [^\n]*\n/.test(cleaned.subarray(0, 300).toString('latin1'))) {
                                const firstLine = cleaned.indexOf(0x0a);
                                if (firstLine >= 0)
                                    cleaned = cleaned.subarray(firstLine + 1);
                            }
                            const mail = parseRawMail(cleaned, {
                                list: summary.list,
                                source: result.providerId,
                                format: 'raw',
                            });
                            await this.store.upsertParsedMail(mail, cleaned);
                            parsedCount += 1;
                        }
                        catch {
                            // Skip a malformed message; the rest of the thread still helps.
                        }
                    }
                    fetchedRemote = parsedCount > 0;
                    thread = this.store.threadViewFor(id, { source: messages.length > cap ? 'partial' : 'remote-thread' });
                    if (messages.length > cap)
                        thread = { ...(thread ?? { rootId: summary.id, flat: [], count: 0, source: 'partial' }), hasMoreRemote: true };
                }
                catch (err) {
                    if (isAbortLike(err))
                        throw err;
                    error = err instanceof Error ? err.message : String(err);
                    thread = this.store.threadViewFor(id, { source: 'partial', hasMoreRemote: true });
                }
            }
        }
        return { ...(thread === undefined ? {} : { thread }), ...(error === undefined ? {} : { error }), fetchedRemote };
    }
    async remoteSearch(options) {
        const settings = this.store.getSettings();
        const ast = parseQuery(options.query);
        if (!hasRemoteSupportedTerms(ast)) {
            return {
                items: [],
                providerId: 'none',
                providerName: '',
                query: options.query,
                translatedQuery: '',
                scope: 'remote',
                offset: 0,
                error: 'Query is empty',
            };
        }
        const explicitLists = collectListFilters(ast);
        const lists = (options.lists && options.lists.length > 0 ? options.lists : explicitLists.length > 0 ? explicitLists : settings.watchedLists).slice(0, 8);
        const translatedQuery = translateForLore(ast);
        const offset = Math.max(0, options.offset ?? 0);
        const limit = Math.max(1, Math.min(options.limit ?? 100, 200));
        const items = [];
        const seen = new Set();
        let providerId = 'lore-http';
        let providerName = 'Lore HTTP (public-inbox)';
        const errors = [];
        let nextOffset;
        for (const list of lists) {
            if (options.signal?.aborted)
                break;
            try {
                const existingBefore = new Set();
                for (const hit of items)
                    existingBefore.add(normalizeMsgIdKey(hit.summary.id));
                const result = await this.registry.search(list, translatedQuery || '', { offset, limit }, options.signal);
                providerId = result.providerId;
                const provider = this.registry.getProvider(result.providerId);
                if (provider)
                    providerName = provider.name;
                for (const summary of result.value.items) {
                    const key = normalizeMsgIdKey(summary.id);
                    if (!key || seen.has(key) || existingBefore.has(key))
                        continue;
                    seen.add(key);
                    const passed = evaluateQuery(ast, summary, {
                        now: Date.now(),
                        isFavorite: id => this.store.isFavorite(id),
                        isRead: id => this.store.isRead(id),
                        remoteMode: true,
                    });
                    if (!passed)
                        continue;
                    const cached = this.store.getSummary(summary.id) !== undefined;
                    this.store.upsertSummaries([summary], { pending: false });
                    items.push({ summary, cached });
                    if (items.length >= 200)
                        break;
                }
                if (result.value.nextOffset !== undefined)
                    nextOffset = result.value.nextOffset;
            }
            catch (error) {
                if (isAbortLike(error))
                    break;
                errors.push(`${list}: ${error instanceof Error ? error.message : String(error)}`);
            }
            if (items.length >= 200)
                break;
        }
        if (items.length > 0)
            await this.store.saveIndex();
        return {
            items,
            providerId,
            providerName,
            query: options.query,
            translatedQuery,
            scope: 'remote',
            offset,
            ...(nextOffset === undefined ? {} : { nextOffset }),
            ...(errors.length > 0 && items.length === 0 ? { error: errors.join(' | ') } : {}),
        };
    }
    getLastErrors() {
        return [...this.lastErrors];
    }
    dispose() {
        this.disposed = true;
        this.catalog.dispose();
    }
}
export function mailGetResultFromEngine(result, store) {
    const thread = store.threadViewFor(result.summary.id);
    const revisions = store.revisionsFor(result.summary.id);
    const seriesParts = store.seriesPartsFor(result.summary.id);
    return {
        summary: result.summary,
        ...(result.mail === undefined ? {} : { mail: result.mail }),
        cached: result.cached,
        ...(result.error === undefined ? {} : { error: result.error }),
        ...(result.errorKind === undefined ? {} : { errorKind: result.errorKind }),
        ...(thread === undefined ? {} : { thread }),
        ...(seriesParts.length > 0 ? { seriesParts } : {}),
        ...(revisions === undefined ? {} : { revisions }),
        ...(result.providerId === undefined ? {} : { providerId: result.providerId }),
    };
}
void mergeThreadCount;
