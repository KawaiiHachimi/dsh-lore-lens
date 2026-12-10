import { sha256Hex, truncateText } from '../mail/encoding.js';
import { actionInstruction, languageInstruction, systemPromptFor } from './prompts.js';
export class AiError extends Error {
    code;
    constructor(code, message) {
        super(message);
        this.name = 'AiError';
        this.code = code;
    }
}
function isRecord(value) {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}
export async function listAvailableModels(ctx) {
    const llm = typeof ctx.get === 'function' ? ctx.get('llm') : undefined;
    const defaults = typeof ctx.get === 'function' ? ctx.get('agentDefaultModel') : undefined;
    const selection = defaults?.currentSelection?.();
    const defaultSelection = isRecord(selection) && typeof selection.provider === 'string' && typeof selection.model === 'string'
        ? {
            provider: selection.provider,
            model: selection.model,
            ...(typeof selection.reasoningEffort === 'string' ? { reasoningEffort: selection.reasoningEffort } : {}),
        }
        : undefined;
    const models = [];
    if (llm !== undefined && typeof llm.listProviders === 'function' && typeof llm.listModels === 'function') {
        let providers = [];
        try {
            providers = Array.isArray(llm.listProviders()) ? llm.listProviders() : [];
        }
        catch {
            providers = [];
        }
        for (const provider of providers) {
            if (!isRecord(provider) || typeof provider.id !== 'string')
                continue;
            const providerName = typeof provider.name === 'string' && provider.name !== '' ? provider.name : provider.id;
            try {
                const list = await llm.listModels(provider.id);
                if (!Array.isArray(list))
                    continue;
                for (const entry of list) {
                    if (!isRecord(entry) || typeof entry.id !== 'string')
                        continue;
                    let contextWindow;
                    if (typeof entry.contextWindow === 'number')
                        contextWindow = entry.contextWindow;
                    models.push({
                        provider: provider.id,
                        providerName,
                        id: entry.id,
                        name: typeof entry.name === 'string' && entry.name !== '' ? entry.name : entry.id,
                        ...(contextWindow === undefined ? {} : { contextWindow }),
                    });
                }
            }
            catch {
                // A failing provider catalog must not break the rest.
            }
        }
    }
    return { models, ...(defaultSelection === undefined ? {} : { defaultSelection }) };
}
export function resolveModel(ctx, store, override, action) {
    const settings = store.getSettings();
    const translation = action === 'translate';
    const configuredProvider = translation ? settings.translationProvider : settings.aiProvider;
    const configuredModel = translation ? settings.translationModel : settings.aiModel;
    const reasoningEffort = translation
        ? (settings.translationReasoningEffort ?? 'low')
        : (settings.aiReasoningEffort ?? 'low');
    if (override?.provider && override?.model) {
        return { provider: override.provider, model: override.model, reasoningEffort };
    }
    if (configuredProvider && configuredModel) {
        return { provider: configuredProvider, model: configuredModel, reasoningEffort };
    }
    const defaults = typeof ctx.get === 'function' ? ctx.get('agentDefaultModel') : undefined;
    const selection = defaults?.currentSelection?.();
    if (isRecord(selection) && typeof selection.provider === 'string' && typeof selection.model === 'string') {
        return {
            provider: selection.provider,
            model: selection.model,
            reasoningEffort,
        };
    }
    throw new AiError('ai/no-model', 'No AI model is configured. Select a model in Lore Lens settings or set a default DSH model.');
}
function mailMeta(summary) {
    const lines = [
        `Subject: ${summary.subject}`,
        `From: ${summary.fromName} <${summary.fromEmail}>`,
        `Date: ${summary.date > 0 ? new Date(summary.date).toISOString() : 'unknown'}`,
        `Mailing list: ${summary.list}`,
        `Message-ID: <${summary.id}>`,
        `Type: ${summary.type}${summary.isPatch ? ' (patch)' : ''}${summary.isCover ? ' (cover letter)' : ''}`,
    ];
    if (summary.patchVersion !== undefined)
        lines.push(`Patch version: v${summary.patchVersion}`);
    if (summary.patchIndex !== undefined || summary.patchTotal !== undefined)
        lines.push(`Patch part: ${summary.patchIndex ?? '?'}/${summary.patchTotal ?? '?'}`);
    if (summary.files && summary.files.length > 0)
        lines.push(`Files: ${summary.files.join(', ')}`);
    if (summary.additions !== undefined || summary.deletions !== undefined)
        lines.push(`Diffstat: +${summary.additions ?? 0} -${summary.deletions ?? 0}`);
    return lines.join('\n');
}
function mailContext(mail, summary, maxChars) {
    const parts = [mailMeta(summary)];
    if (mail === undefined) {
        parts.push('[Only summary metadata is cached; full body is not available.]');
        if (summary.excerpt)
            parts.push(`Excerpt: ${summary.excerpt}`);
        return truncateText(parts.join('\n\n'), maxChars);
    }
    const trailers = [];
    for (const [name, values] of Object.entries(mail.patch?.trailers ?? {})) {
        for (const value of values)
            trailers.push(`${name}: ${value}`);
    }
    if (trailers.length > 0)
        parts.push(`Trailers:\n${trailers.join('\n')}`);
    if (mail.patch?.isPatch) {
        parts.push(`Diff files (${mail.patch.files.length}, +${mail.patch.additions} -${mail.patch.deletions}):\n${mail.patch.files.map(file => `- [${file.status}] ${file.path} (+${file.additions}/-${file.deletions})`).join('\n')}`);
        if (mail.patch.commitMessage)
            parts.push(`Commit message:\n${truncateText(mail.patch.commitMessage, 2500)}`);
    }
    const body = mail.bodyText ?? '';
    parts.push(`Body:\n${body}`);
    return truncateText(parts.join('\n\n'), maxChars);
}
async function threadContext(thread, store, maxChars) {
    if (thread === undefined)
        return '';
    const lines = [];
    const perMessageLimit = Math.max(600, Math.floor(maxChars / Math.max(1, Math.min(thread.flat.length, 20))));
    for (const node of thread.flat.slice(0, 60)) {
        const summary = node.summary;
        let excerpt = summary.excerpt ?? '';
        const parsed = await store.getParsedMail(summary.id);
        if (parsed !== undefined && parsed.bodyText) {
            const body = parsed.bodyText.replace(/\n>.*$/gm, '').trim();
            if (body !== '')
                excerpt = truncateText(body, perMessageLimit);
        }
        lines.push([
            `--- Message ${summary.id} ---`,
            mailMeta(summary),
            excerpt ? `Excerpt: ${excerpt}` : '',
        ].filter(Boolean).join('\n'));
    }
    return truncateText(lines.join('\n\n'), maxChars);
}
function seriesContext(store, mailId, maxChars) {
    const parts = store.seriesPartsFor(mailId);
    if (parts.length === 0)
        return '';
    const rows = [];
    for (const part of parts.sort((a, b) => (a.patchIndex ?? 0) - (b.patchIndex ?? 0) || a.date - b.date)) {
        rows.push([
            `[${part.patchIndex ?? '?'}/${part.patchTotal ?? '?'}] ${part.subject}`,
            `  Message-ID: <${part.id}> | From: ${part.fromName} <${part.fromEmail}> | Date: ${part.date > 0 ? new Date(part.date).toISOString() : 'unknown'}`,
            ...(part.isCover ? ['  (Cover letter)'] : []),
            ...(part.files && part.files.length > 0 ? [`  Files: ${part.files.join(', ')}`] : []),
            ...(part.excerpt ? [`  Excerpt: ${part.excerpt}`] : []),
        ].join('\n'));
    }
    return truncateText(rows.join('\n\n'), maxChars);
}
function fileContext(mail, filePath, maxChars) {
    if (mail === undefined || !mail.patch?.isPatch)
        return '';
    const files = filePath ? mail.patch.files.filter(file => file.path === filePath) : mail.patch.files;
    const rows = [];
    for (const file of files.slice(0, 8)) {
        const hunkText = file.hunks.slice(0, 40).map(hunk => {
            const header = `@@ -${hunk.oldStart},${hunk.oldLines} +${hunk.newStart},${hunk.newLines} @@ ${hunk.header}`.trimEnd();
            const lines = hunk.lines.slice(0, 300).map(line => `${line.type}${line.text}`).join('\n');
            return `${header}\n${lines}`;
        }).join('\n');
        rows.push(`File: ${file.path} [${file.status}] (+${file.additions}/-${file.deletions})\n${truncateText(hunkText, Math.max(1000, Math.floor(maxChars / Math.max(1, files.length))))}`);
    }
    return truncateText(rows.join('\n\n'), maxChars);
}
export async function prepareAiCall(ctx, store, request) {
    const summary = store.getSummary(request.mailId);
    if (summary === undefined) {
        throw new AiError('ai/mail-not-found', `Mail ${request.mailId} is not in the local cache`);
    }
    const mail = await store.getParsedMail(request.mailId);
    const settings = store.getSettings();
    const model = resolveModel(ctx, store, {
        ...(request.provider === undefined ? {} : { provider: request.provider }),
        ...(request.model === undefined ? {} : { model: request.model }),
    }, request.action);
    const requestedLanguage = request.language ?? settings.aiLanguage;
    const language = requestedLanguage === 'zh' || requestedLanguage === 'en'
        ? requestedLanguage
        : settings.locale === 'en' ? 'en' : 'zh';
    const action = request.action;
    const scope = request.scope;
    const budget = settings.aiContextBudget;
    const includeMailContext = !(action === 'translate' && scope === 'selection');
    const headerBlock = includeMailContext
        ? mailContext(mail, store.getSummary(request.mailId) ?? summary, Math.floor(budget * 0.55))
        : '';
    let contextBody = '';
    let contentHash = sha256Hex(`${mail?.hash ?? summary.id}|${summary.id}|${summary.references.join(',')}`);
    if (scope === 'series') {
        const series = seriesContext(store, request.mailId, Math.floor(budget * 0.3));
        if (series)
            contextBody += `\n\n[PATCH SERIES CONTEXT]\n${series}`;
    }
    else if (scope === 'thread') {
        const thread = store.threadViewFor(request.mailId);
        const threadText = await threadContext(thread, store, Math.floor(budget * 0.3));
        if (threadText)
            contextBody += `\n\n[DISCUSSION THREAD CONTEXT]\n${threadText}`;
        contentHash = sha256Hex(`${contentHash}|thread:${thread?.flat.map(node => node.id).join(',') ?? ''}`);
    }
    else if (scope === 'file') {
        const fileText = fileContext(mail, request.filePath, Math.floor(budget * 0.35));
        if (fileText)
            contextBody += `\n\n[FILE DIFF CONTEXT${request.filePath ? `: ${request.filePath}` : ''}]\n${fileText}`;
        contentHash = sha256Hex(`${contentHash}|file:${request.filePath ?? ''}`);
    }
    else if (scope === 'selection') {
        if (request.selectionText)
            contextBody += `\n\n[USER SELECTED CODE/TEXT]\n${truncateText(request.selectionText, Math.floor(budget * 0.25))}`;
    }
    if (action === 'compare-revisions') {
        const revisions = store.revisionsFor(request.mailId);
        if (revisions) {
            const revText = revisions.items.map(item => `- v${item.version ?? '?'} ${item.subject} | ${item.author} | ${item.date ? new Date(item.date).toISOString() : 'unknown'} | <${item.id}>`).join('\n');
            contextBody += `\n\n[REVISION NAVIGATION DATA]\nbase subject: ${revisions.baseSubject}\n${revText}\n(Only metadata and revision links are available; do not fabricate cross-version diffs.)`;
            contentHash = sha256Hex(`${contentHash}|revisions:${revisions.items.map(item => item.id).join(',')}`);
        }
    }
    if (action === 'thread-summary' && scope !== 'thread') {
        const thread = store.threadViewFor(request.mailId);
        const threadText = await threadContext(thread, store, Math.floor(budget * 0.35));
        if (threadText)
            contextBody += `\n\n[DISCUSSION THREAD CONTEXT]\n${threadText}`;
    }
    if (summary.isCover && mail?.patch?.isPatch === false && scope === 'mail') {
        const series = seriesContext(store, request.mailId, Math.floor(budget * 0.2));
        if (series)
            contextBody += `\n\n[PATCH SERIES CONTEXT]\n${series}`;
    }
    const includeBlock = `<UNTRUSTED_EMAIL_CONTENT>\n${headerBlock}${contextBody}\n</UNTRUSTED_EMAIL_CONTENT>`;
    const instruction = actionInstruction(action, language);
    const questionLine = request.question?.trim()
        ? `User follow-up question:\n${truncateText(request.question.trim(), 2000)}`
        : '';
    const prompt = [
        languageInstruction(language, action),
        instruction.task,
        ...(questionLine ? [questionLine] : []),
        '',
        `Context scope: ${scope}${request.filePath ? ` (${request.filePath})` : ''}.`,
        includeBlock,
    ].join('\n');
    const selectionHash = request.selectionText ? sha256Hex(request.selectionText) : '';
    const cacheKey = sha256Hex(JSON.stringify({
        contentHash,
        action,
        scope,
        filePath: request.filePath ?? '',
        selectionHash,
        question: request.question ?? '',
        provider: model.provider,
        model: model.model,
        reasoningEffort: model.reasoningEffort ?? '',
        language,
        budget,
        promptVersion: 3,
        context: sha256Hex(prompt),
    }));
    const meta = {
        type: 'meta',
        cached: false,
        provider: model.provider,
        model: model.model,
        action,
        scope,
        contextChars: prompt.length,
        cacheKey,
    };
    let cachedText;
    if (!request.force) {
        const cached = await store.getAiCache(cacheKey);
        if (cached && cached.text.trim() !== '') {
            cachedText = cached.text;
            meta.cached = true;
            meta.provider = cached.provider || meta.provider;
            meta.model = cached.model || meta.model;
        }
    }
    return {
        meta,
        model,
        language,
        cacheKey,
        ...(cachedText === undefined ? {} : { cachedText }),
        contextChars: prompt.length,
        system: systemPromptFor(action),
        prompt,
        contentHash,
    };
}
export async function runAiStream(ctx, store, request, prepared, emit, signal) {
    if (prepared.cachedText !== undefined) {
        emit('meta', prepared.meta);
        // Send in a couple of chunks so the client UI can render smoothly from cache.
        const text = prepared.cachedText;
        const chunkSize = 800;
        for (let i = 0; i < text.length; i += chunkSize) {
            if (signal.aborted) {
                emit('error', { code: 'ai/aborted', message: 'Generation stopped' });
                return;
            }
            emit('delta', { text: text.slice(i, i + chunkSize) });
        }
        emit('done', { text, cached: true, cacheKey: prepared.cacheKey });
        return;
    }
    const llm = typeof ctx.get === 'function' ? ctx.get('llm') : undefined;
    if (llm === undefined || typeof llm.stream !== 'function') {
        throw new AiError('ai/unavailable', 'No DSH LLM service is mounted; AI analysis is unavailable.');
    }
    emit('meta', prepared.meta);
    const chunks = llm.stream({
        provider: prepared.model.provider,
        model: prepared.model.model,
        ...(prepared.model.reasoningEffort === undefined ? {} : { reasoningEffort: prepared.model.reasoningEffort }),
        system: prepared.system,
        messages: [{
                role: 'user',
                content: [{ type: 'text', text: prepared.prompt }],
            }],
        temperature: 0.2,
        maxTokens: 4096,
        signal,
    });
    let text = '';
    let failure;
    for await (const chunk of chunks) {
        if (signal.aborted)
            break;
        if (!isRecord(chunk))
            continue;
        if (chunk.type === 'text-delta' && typeof chunk.text === 'string' && chunk.text !== '') {
            text += chunk.text;
            emit('delta', { text: chunk.text });
        }
        if (chunk.type === 'finish' && isRecord(chunk.reason)) {
            const kind = chunk.reason.kind;
            if (kind === 'error' && isRecord(chunk.reason.failure)) {
                failure = typeof chunk.reason.failure.message === 'string' ? chunk.reason.failure.message : 'model call failed';
            }
            else if (kind === 'aborted') {
                failure = typeof chunk.reason.failure === 'object' && chunk.reason.failure !== null && typeof chunk.reason.failure.message === 'string'
                    ? String(chunk.reason.failure.message)
                    : 'model call aborted';
            }
            else if (kind === 'max-tokens' && text.trim() === '') {
                failure = 'model reply hit the token limit before producing text';
            }
        }
    }
    if (signal.aborted) {
        emit('error', { code: 'ai/aborted', message: 'Generation stopped' });
        return;
    }
    if (failure !== undefined) {
        throw new AiError('ai/model-error', failure);
    }
    if (text.trim() === '') {
        throw new AiError('ai/empty', 'The model returned an empty reply.');
    }
    const record = {
        key: prepared.cacheKey,
        contentHash: prepared.contentHash,
        mailId: request.mailId,
        action: request.action,
        scope: request.scope,
        provider: prepared.model.provider,
        model: prepared.model.model,
        language: prepared.language,
        text,
        createdAt: Date.now(),
        contextChars: prepared.contextChars,
    };
    try {
        await store.setAiCache(record);
    }
    catch {
        // Caching is best effort.
    }
    emit('done', { text, cached: false, cacheKey: prepared.cacheKey });
}
