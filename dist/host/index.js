/** Lore Lens Host plugin: providers, local-first store, sync engine and authenticated browser API. */
import { Store } from './store.js';
import { ProviderRegistry } from './providers/registry.js';
import { SyncEngine } from './sync/engine.js';
import { handleRpc } from './rpc.js';
import { prepareAiCall, runAiStream } from './ai/service.js';
import { isRecord } from './util.js';
export const name = 'lore-lens';
/** Host services required before Lore Lens can activate. */
export const inject = ['connection', 'webServer'];
function legacyRejection(ctx, req, peer) {
    const legacy = ctx.connection?.requestRejection;
    if (typeof legacy === 'function') {
        const rejection = legacy.call(ctx.connection, { headers: req.headers });
        if (rejection !== undefined)
            return true;
        return false;
    }
    return peer === undefined;
}
async function readBody(req, maxBytes) {
    let body = '';
    for await (const chunk of req) {
        body += chunk;
        if (body.length > maxBytes) {
            const error = new Error('request body too large');
            error.code = 'TOO_LARGE';
            throw error;
        }
    }
    return body;
}
function sendJson(res, status, data) {
    res.writeHead(status, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
    });
    res.end(JSON.stringify(data));
}
function validateAiRequest(params) {
    if (!isRecord(params))
        return undefined;
    const mailId = typeof params.mailId === 'string' ? params.mailId.trim() : '';
    if (mailId === '')
        return undefined;
    const actions = ['explain', 'plain', 'translate', 'thread-summary', 'code-analysis', 'impact', 'compare-revisions', 'custom'];
    const action = typeof params.action === 'string' && actions.includes(params.action) ? params.action : 'explain';
    const scopes = ['mail', 'series', 'thread', 'file', 'selection'];
    const scope = typeof params.scope === 'string' && scopes.includes(params.scope) ? params.scope : 'mail';
    const result = {
        mailId,
        action,
        scope,
        ...(typeof params.filePath === 'string' && params.filePath.trim() !== '' ? { filePath: params.filePath.trim().slice(0, 600) } : {}),
        ...(typeof params.selectionText === 'string' && params.selectionText.trim() !== '' ? { selectionText: params.selectionText.slice(0, 20_000) } : {}),
        ...(typeof params.question === 'string' && params.question.trim() !== '' ? { question: params.question.trim().slice(0, 4000) } : {}),
        ...(typeof params.provider === 'string' && params.provider.trim() !== '' ? { provider: params.provider.trim() } : {}),
        ...(typeof params.model === 'string' && params.model.trim() !== '' ? { model: params.model.trim() } : {}),
        ...(params.language === 'zh' || params.language === 'en' || params.language === 'auto' ? { language: params.language } : {}),
        ...(params.force === true ? { force: true } : {}),
    };
    return result;
}
/**
 * Activate Lore Lens in the Host composition.
 */
export function apply(ctx, config = {}) {
    const store = new Store(config && typeof config === 'object' ? config : {});
    const registry = new ProviderRegistry(store.getSettings());
    const engine = new SyncEngine({ store, registry });
    ctx.effect(() => ctx.webServer.register({
        kind: 'prefix',
        path: '/lore-lens',
        auth: 'required',
        handler: async (req, res, peer) => {
            const url = new URL(req.url ?? '/', 'http://localhost');
            if (legacyRejection(ctx, req, peer)) {
                sendJson(res, 401, { ok: false, error: { code: 'unauthorized', message: 'unauthorized' } });
                return;
            }
            if (req.method === 'POST' && url.pathname === '/lore-lens/rpc') {
                const controller = new AbortController();
                // IncomingMessage 'close' fires once the request body completes; abort only
                // when the response closes before it was written (a real client abort).
                const onClose = () => {
                    if (!res.writableEnded)
                        controller.abort();
                };
                res.on?.('close', onClose);
                try {
                    const body = await readBody(req, 4_000_000);
                    let envelope;
                    try {
                        const parsed = JSON.parse(body);
                        envelope = isRecord(parsed) ? parsed : {};
                    }
                    catch {
                        sendJson(res, 400, { ok: false, error: { code: 'lore-lens/BAD_REQUEST', message: 'body is not JSON' } });
                        return;
                    }
                    if (typeof envelope.method !== 'string') {
                        sendJson(res, 400, { ok: false, error: { code: 'lore-lens/BAD_REQUEST', message: 'method is required' } });
                        return;
                    }
                    await store.ready();
                    const result = await handleRpc({ ctx, store, registry, engine }, envelope.method, envelope.params, controller.signal);
                    sendJson(res, 200, result);
                }
                catch (error) {
                    if (error?.code === 'TOO_LARGE') {
                        sendJson(res, 413, { ok: false, error: { code: 'lore-lens/TOO_LARGE', message: 'request body too large' } });
                    }
                    else {
                        sendJson(res, 500, { ok: false, error: { code: 'lore-lens/internal', message: error instanceof Error ? error.message : String(error) } });
                    }
                }
                finally {
                    res.off?.('close', onClose);
                }
                return;
            }
            if (req.method === 'POST' && url.pathname === '/lore-lens/ai/stream') {
                let body = '';
                try {
                    body = await readBody(req, 1_000_000);
                }
                catch {
                    sendJson(res, 413, { ok: false, error: { code: 'lore-lens/TOO_LARGE', message: 'request body too large' } });
                    return;
                }
                let parsed;
                try {
                    parsed = JSON.parse(body);
                }
                catch {
                    sendJson(res, 400, { ok: false, error: { code: 'lore-lens/BAD_REQUEST', message: 'body is not JSON' } });
                    return;
                }
                const aiRequest = validateAiRequest(parsed);
                if (aiRequest === undefined) {
                    sendJson(res, 400, { ok: false, error: { code: 'lore-lens/INVALID_INPUT', message: 'mailId is required' } });
                    return;
                }
                const controller = new AbortController();
                const onClose = () => {
                    if (!res.writableEnded)
                        controller.abort();
                };
                req.on?.('close', () => {
                    // Request body completed; wait for response close to detect client abort.
                });
                res.on?.('close', onClose);
                let prepared;
                try {
                    prepared = await prepareAiCall(ctx, store, aiRequest);
                }
                catch (error) {
                    const code = typeof error?.code === 'string' ? error.code : 'ai/error';
                    sendJson(res, 400, { ok: false, error: { code, message: error instanceof Error ? error.message : String(error) } });
                    res.off?.('close', onClose);
                    return;
                }
                res.writeHead(200, {
                    'Content-Type': 'text/event-stream; charset=utf-8',
                    'Cache-Control': 'no-cache, no-transform',
                    'Connection': 'keep-alive',
                    'X-Accel-Buffering': 'no',
                });
                res.flushHeaders?.();
                let ended = false;
                const heartbeat = setInterval(() => {
                    if (!ended) {
                        try {
                            res.write(': keepalive\n\n');
                        }
                        catch { /* ignore */ }
                    }
                }, 15_000);
                heartbeat.unref?.();
                const writeEvent = (event, data) => {
                    if (ended)
                        return;
                    try {
                        res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
                    }
                    catch {
                        ended = true;
                    }
                };
                try {
                    await runAiStream(ctx, store, aiRequest, prepared, writeEvent, controller.signal);
                }
                catch (error) {
                    const code = typeof error?.code === 'string' ? error.code : 'ai/error';
                    writeEvent('error', { code, message: error instanceof Error ? error.message : String(error) });
                }
                finally {
                    ended = true;
                    clearInterval(heartbeat);
                    res.off?.('close', onClose);
                    try {
                        res.end();
                    }
                    catch { /* ignore */ }
                }
                return;
            }
            sendJson(res, 404, { ok: false, error: { code: 'lore-lens/not-found', message: 'not found' } });
        },
    }), 'lore-lens: http api');
    ctx.effect(() => () => {
        engine.dispose();
        registry.dispose();
        store.dispose();
    }, 'lore-lens: teardown');
}
