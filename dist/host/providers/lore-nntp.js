import { extractReferencesHeader, normalizeMessageId, parseDateHeader, parseSingleAddress, truncateText } from '../mail/encoding.js';
import { parseSubject } from '../mail/subject.js';
import { NntpClient } from './nntp-client.js';
import { ProviderError, isAbortLike } from './types.js';
const CAPABILITIES = {
    recent: true,
    olderPaging: true,
    rawMail: true,
    fullThread: false,
    remoteSearch: false,
    incremental: true,
    crossListMessageId: true,
};
const LIST_ALIASES = {
    lkml: 'org.kernel.vger.linux-kernel',
    'linux-kernel': 'org.kernel.vger.linux-kernel',
    'linux-btrfs': 'org.kernel.vger.linux-btrfs',
};
const GROUP_PREFIXES = [
    'org.kernel.vger.',
    'org.freedesktop.lists.',
    'dev.linux.lists.',
    'org.infradead.lists.',
    'com.openwall.lists.',
    'de.saout.',
    'com.redhat.',
    'com.zx2c4.lists.',
];
function mapNntpError(error, providerId) {
    if (error instanceof ProviderError)
        return error;
    const message = error instanceof Error ? error.message : String(error);
    if (isAbortLike(error))
        return new ProviderError(providerId, 'aborted', message || 'Request aborted', { cause: error });
    if (/timed out|timeout/i.test(message))
        return new ProviderError(providerId, 'timeout', message, { cause: error });
    if (/ENOTFOUND|ECONNREFUSED|ECONNRESET|EHOSTUNREACH|EAI_AGAIN|socket hang up|closed/i.test(message)) {
        return new ProviderError(providerId, 'network', message, { retryable: true, cause: error });
    }
    if (/certificate|TLS|SSL/i.test(message))
        return new ProviderError(providerId, 'network', message, { cause: error });
    return new ProviderError(providerId, 'unknown', message, { cause: error });
}
function parseOverviewLine(line, list) {
    const fields = line.split('\t');
    if (fields.length < 7)
        return undefined;
    const num = Number(fields[0]);
    if (!Number.isFinite(num))
        return undefined;
    const subjectRaw = fields[1] ?? '';
    const fromRaw = fields[2] ?? '';
    const dateRaw = fields[3] ?? '';
    const msgid = normalizeMessageId(fields[4] ?? '');
    if (msgid === '')
        return undefined;
    const references = extractReferencesHeader(fields[5] ?? '');
    const inReplyTo = references.length > 0 ? references[references.length - 1] : undefined;
    const bytes = Number(fields[6]);
    const lines = Number(fields[7]);
    const from = parseSingleAddress(fromRaw);
    const subject = parseSubject(subjectRaw, from.email, from.name);
    const date = parseDateHeader(dateRaw);
    const summary = {
        id: msgid,
        list,
        subject: subject.subject,
        baseSubject: subject.baseSubject,
        fromName: from.name || from.email,
        fromEmail: from.email,
        date,
        ...(inReplyTo === undefined ? {} : { inReplyTo }),
        references,
        ...(Number.isFinite(bytes) ? { bytes } : {}),
        ...(Number.isFinite(lines) ? { lines } : {}),
        source: 'lore-nntp',
        msgNumber: num,
        type: subject.type,
        isPatch: subject.isPatch,
        isCover: subject.isCover,
        ...(subject.patchVersion === undefined ? {} : { patchVersion: subject.patchVersion }),
        ...(subject.patchIndex === undefined ? {} : { patchIndex: subject.patchIndex }),
        ...(subject.patchTotal === undefined ? {} : { patchTotal: subject.patchTotal }),
        isBot: subject.isBot,
        fetched: false,
    };
    return summary;
}
export class LoreNntpProvider {
    config;
    id = 'lore-nntp';
    name = 'Lore NNTP';
    capabilities = CAPABILITIES;
    client;
    groupCache;
    selectedGroup;
    lastCommandAt = 0;
    constructor(config) {
        this.config = config;
        this.client = new NntpClient({ host: config.host, port: config.port, tls: config.tls, timeoutMs: config.timeoutMs });
    }
    async waitForSlot(signal) {
        if (signal?.aborted)
            throw new ProviderError(this.id, 'aborted', 'Request aborted');
        const wait = Math.max(0, this.lastCommandAt + this.config.minIntervalMs - Date.now());
        if (wait > 0) {
            await new Promise((resolve, reject) => {
                let done = false;
                let onAbort;
                const finish = (error) => {
                    if (done)
                        return;
                    done = true;
                    clearTimeout(timer);
                    if (onAbort !== undefined)
                        signal?.removeEventListener('abort', onAbort);
                    if (error)
                        reject(error);
                    else
                        resolve();
                };
                const timer = setTimeout(() => finish(), wait);
                onAbort = () => finish(new ProviderError(this.id, 'aborted', 'Request aborted'));
                signal?.addEventListener('abort', onAbort, { once: true });
            });
        }
        if (signal?.aborted)
            throw new ProviderError(this.id, 'aborted', 'Request aborted');
        this.lastCommandAt = Date.now();
    }
    async spacedCommand(line, multiline = false, signal) {
        await this.waitForSlot(signal);
        return this.client.command(line, multiline, signal);
    }
    async spacedRaw(line, signal) {
        await this.waitForSlot(signal);
        return this.client.commandRaw(line, true, signal);
    }
    async loadGroups(signal) {
        if (this.groupCache !== undefined)
            return this.groupCache;
        const response = await this.spacedCommand('LIST', true, signal);
        if (response.code !== 215 || response.lines === undefined) {
            throw new ProviderError(this.id, 'http', `NNTP LIST failed: ${response.code} ${response.message}`);
        }
        const groups = new Set();
        for (const line of response.lines) {
            const name = line.trim().split(/\s+/)[0];
            if (name)
                groups.add(name);
        }
        this.groupCache = groups;
        return groups;
    }
    async resolveNewsgroup(list, signal) {
        const normalized = list.trim();
        if (normalized === '')
            throw new ProviderError(this.id, 'unsupported', 'Empty mailing list name');
        const groups = await this.loadGroups(signal);
        const alias = LIST_ALIASES[normalized.toLowerCase()];
        if (alias !== undefined && groups.has(alias))
            return alias;
        if (groups.has(normalized))
            return normalized;
        for (const prefix of GROUP_PREFIXES) {
            const candidate = `${prefix}${normalized}`;
            if (groups.has(candidate))
                return candidate;
        }
        const lower = normalized.toLowerCase();
        for (const group of groups) {
            const lastSegment = group.split('.').pop() ?? '';
            if (lastSegment.toLowerCase() === lower)
                return group;
        }
        throw new ProviderError(this.id, 'unsupported', `Mailing list "${normalized}" is not present on the NNTP server (${groups.size} groups); falling back to another source.`, { details: { list: normalized } });
    }
    async selectGroup(list, signal) {
        const newsgroup = await this.resolveNewsgroup(list, signal);
        const response = await this.spacedCommand(`GROUP ${newsgroup}`, false, signal);
        if (response.code !== 211) {
            this.selectedGroup = undefined;
            throw new ProviderError(this.id, 'unsupported', `NNTP GROUP ${newsgroup} failed: ${response.message}`);
        }
        const parts = response.message.split(/\s+/);
        const count = Number(parts[0]);
        const first = Number(parts[1]);
        const last = Number(parts[2]);
        if (!Number.isFinite(count) || !Number.isFinite(first) || !Number.isFinite(last)) {
            throw new ProviderError(this.id, 'parse', `Unexpected NNTP GROUP response: ${response.message}`);
        }
        this.selectedGroup = newsgroup;
        return { count, first, last, name: newsgroup };
    }
    async overviewRange(list, low, high, signal) {
        if (high < low)
            return [];
        const summaries = [];
        const chunkSize = 200;
        for (let start = low; start <= high; start += chunkSize) {
            if (signal?.aborted)
                throw new ProviderError(this.id, 'aborted', 'Request aborted');
            const end = Math.min(high, start + chunkSize - 1);
            const response = await this.spacedCommand(`OVER ${start}-${end}`, true, signal);
            if (response.code === 423 || response.code === 420)
                continue;
            if (response.code !== 224 || response.lines === undefined) {
                throw new ProviderError(this.id, 'http', `NNTP OVER ${start}-${end} failed: ${response.code} ${response.message}`);
            }
            for (const line of response.lines) {
                const summary = parseOverviewLine(line, list);
                if (summary !== undefined)
                    summaries.push(summary);
            }
        }
        return summaries;
    }
    async recent(list, options, signal) {
        try {
            const state = await this.selectGroup(list, signal);
            const limit = Math.max(1, Math.min(options.limit ?? 25, 200));
            const low = Math.max(state.first, state.last - limit + 1);
            const items = await this.overviewRange(list, low, state.last, signal);
            return items.sort((a, b) => (b.msgNumber ?? 0) - (a.msgNumber ?? 0));
        }
        catch (error) {
            throw mapNntpError(error, this.id);
        }
    }
    async older(list, cursor, limit, signal) {
        try {
            const state = await this.selectGroup(list, signal);
            const cap = Math.max(1, Math.min(limit, 200));
            let highExclusive;
            if (cursor !== undefined && cursor !== '') {
                const parsed = Number(cursor);
                if (!Number.isFinite(parsed))
                    throw new ProviderError(this.id, 'parse', `Invalid NNTP cursor: ${cursor}`);
                highExclusive = Math.min(state.last + 1, parsed);
            }
            else {
                highExclusive = state.last + 1;
            }
            const low = Math.max(state.first, highExclusive - cap);
            const high = highExclusive - 1;
            if (high < low || low > state.last) {
                return { items: [], done: true };
            }
            const items = await this.overviewRange(list, low, high, signal);
            const sorted = items.sort((a, b) => (b.msgNumber ?? 0) - (a.msgNumber ?? 0));
            const done = low <= state.first;
            return {
                items: sorted,
                ...(done ? {} : { cursor: String(low) }),
                done,
            };
        }
        catch (error) {
            throw mapNntpError(error, this.id);
        }
    }
    async fetchRaw(list, id, signal) {
        const fetchArticle = async () => {
            const response = await this.spacedRaw(`ARTICLE <${normalizeMessageId(id)}>`, signal);
            if (response.code === 430 || response.code === 423) {
                throw new ProviderError(this.id, 'not_found', `NNTP article not found: ${id}`, { status: response.code });
            }
            if (response.code !== 220 || response.bytes.length === 0) {
                throw new ProviderError(this.id, 'http', `NNTP ARTICLE failed for ${id}: ${response.code} ${response.message}`);
            }
            return {
                bytes: response.bytes,
                sourceUrl: `nntp://${this.config.host}/${this.selectedGroup ?? '*'} <${id}>`,
            };
        };
        try {
            return await fetchArticle();
        }
        catch (error) {
            const original = mapNntpError(error, this.id);
            if (isAbortLike(original) || list.trim() === '')
                throw original;
            if (original.kind !== 'not_found' && original.kind !== 'http')
                throw original;
            // Some servers require selecting a group first; retry once after GROUP list.
            try {
                await this.selectGroup(list, signal);
                return await fetchArticle();
            }
            catch (retryError) {
                const retried = mapNntpError(retryError, this.id);
                if (isAbortLike(retried) || retried.kind !== 'unsupported')
                    throw retried;
                throw original;
            }
        }
    }
    async fetchThread(_list, _id, _signal) {
        throw new ProviderError(this.id, 'unsupported', 'NNTP provider cannot fetch a whole thread archive; a full-thread source can be used as fallback.');
    }
    async search(_list, _translatedQuery, _options, _signal) {
        throw new ProviderError(this.id, 'unsupported', 'NNTP does not support full-text search. Configure Lore HTTP as fallback for remote search.');
    }
    async probe(signal) {
        const started = Date.now();
        const probeClient = new NntpClient({ host: this.config.host, port: this.config.port, tls: this.config.tls, timeoutMs: this.config.timeoutMs });
        try {
            const caps = await probeClient.command('CAPABILITIES', true, signal);
            const groups = await probeClient.command('LIST NEWSGROUPS org.kernel.vger.linux-block', true, signal);
            const latencyMs = Date.now() - started;
            const hasOver = (caps.lines ?? []).some(line => /\bOVER\b/.test(line));
            return {
                providerId: this.id,
                ok: true,
                latencyMs,
                message: `Connected to ${this.config.host}:${this.config.port}${this.config.tls ? ' (TLS)' : ''}; ${hasOver ? 'OVER supported' : 'capabilities read'}, ${(groups.lines ?? []).length} matched kernel.vger group(s).`,
                kind: 'ok',
                detail: `Groups listed: ${(groups.lines ?? []).join(', ').slice(0, 200)}`,
                capabilities: CAPABILITIES,
                testedUrl: `nntp://${this.config.host}:${this.config.port}`,
            };
        }
        catch (error) {
            const mapped = mapNntpError(error, this.id);
            return {
                providerId: this.id,
                ok: false,
                latencyMs: Date.now() - started,
                message: mapped.message,
                kind: mapped.kind === 'timeout' ? 'timeout' : mapped.kind === 'network' ? 'network' : 'error',
                capabilities: CAPABILITIES,
                testedUrl: `nntp://${this.config.host}:${this.config.port}`,
            };
        }
        finally {
            await probeClient.close();
        }
    }
    dispose() {
        void this.client.close();
    }
}
void truncateText;
