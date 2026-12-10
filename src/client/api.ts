/** Browser API client for the Lore Lens Host RPC and AI SSE endpoints. */
import type { AiRequest, MailGetResult, RpcResponse } from '../shared/types.js';

import { normalizeMailResult } from '../shared/normalize-mail.js';

export class ApiError extends Error {
  readonly code: string;
  readonly detail?: string;
  constructor(message: string, code = 'lore-lens/error', detail?: string) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.detail = detail;
  }
}

async function parseResponse<T>(response: Response, method: string): Promise<T> {
  const text = await response.text();
  let payload: RpcResponse<T> | undefined;
  try {
    payload = JSON.parse(text) as RpcResponse<T>;
  } catch {
    throw new ApiError(`Lore Lens RPC ${method} returned HTTP ${response.status}`, 'lore-lens/http');
  }
  if (!payload || payload.ok !== true) {
    const error = payload && 'error' in payload ? payload.error : undefined;
    throw new ApiError(error?.message ?? `Lore Lens RPC ${method} failed`, error?.code ?? 'lore-lens/rpc');
  }
  return payload.value;
}

export async function rpc<T = unknown>(method: string, params: Record<string, unknown> = {}, signal?: AbortSignal): Promise<T> {
  let response: Response;
  try {
    response = await fetch(new URL('lore-lens/rpc', document.baseURI), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ method, params }),
      credentials: 'same-origin',
      ...(signal === undefined ? {} : { signal }),
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error;
    const detail = error instanceof Error ? error.message : String(error);
    throw new ApiError(`Unable to reach Lore Lens backend: ${detail}`, 'lore-lens/network', detail);
  }
  return parseResponse<T>(response, method);
}

export async function getMail(params: { id: string; fetch: boolean }, signal?: AbortSignal): Promise<MailGetResult> {
  return normalizeMailResult(await rpc<MailGetResult>('mail.get', params, signal));
}

export interface AiStreamHandlers {
  onMeta?: (meta: unknown) => void;
  onDelta?: (text: string) => void;
  onDone?: (data: unknown) => void;
  onError?: (error: { code?: string; message?: string }) => void;
}

export async function streamAi(request: AiRequest, handlers: AiStreamHandlers, signal?: AbortSignal): Promise<void> {
  let response: Response;
  try {
    response = await fetch(new URL('lore-lens/ai/stream', document.baseURI), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
      credentials: 'same-origin',
      ...(signal === undefined ? {} : { signal }),
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') return;
    const detail = error instanceof Error ? error.message : String(error);
    throw new ApiError(`Unable to reach Lore Lens backend: ${detail}`, 'lore-lens/network', detail);
  }
  if (!response.ok || !response.body) {
    const text = await response.text().catch(() => '');
    let message = `AI request failed with HTTP ${response.status}`;
    let code = 'ai/http';
    try {
      const parsed = JSON.parse(text) as { error?: { message?: string; code?: string } };
      if (parsed.error?.message) message = parsed.error.message;
      if (parsed.error?.code) code = parsed.error.code;
    } catch {
      if (text.trim() !== '') message = text.trim().slice(0, 400);
    }
    handlers.onError?.({ code, message });
    return;
  }
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let finished = false;
  const dispatch = (block: string) => {
    let event = 'message';
    const dataLines: string[] = [];
    for (const rawLine of block.split('\n')) {
      const line = rawLine.replace(/\r$/, '');
      if (line.startsWith('event:')) event = line.slice(6).trim();
      else if (line.startsWith('data:')) dataLines.push(line.slice(5).trim());
    }
    if (dataLines.length === 0) return;
    let data: any;
    try {
      data = JSON.parse(dataLines.join('\n'));
    } catch {
      data = { text: dataLines.join('\n') };
    }
    if (event === 'meta') handlers.onMeta?.(data);
    else if (event === 'delta') handlers.onDelta?.(typeof data.text === 'string' ? data.text : '');
    else if (event === 'done') { finished = true; handlers.onDone?.(data); }
    else if (event === 'error') { finished = true; handlers.onError?.(data); }
  };
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      let sep: RegExpExecArray | null;
      while ((sep = /\r?\n\r?\n/.exec(buffer)) !== null) {
        const block = buffer.slice(0, sep.index);
        buffer = buffer.slice(sep.index + sep[0].length);
        dispatch(block);
      }
    }
    buffer += decoder.decode();
    if (buffer.trim()) dispatch(buffer);
    if (!finished && !signal?.aborted) handlers.onError?.({ code: 'ai/interrupted', message: 'AI response ended early. Please retry.' });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') return;
    handlers.onError?.({ code: 'ai/stream', message: error instanceof Error ? error.message : String(error) });
  } finally {
    try { reader.releaseLock(); } catch { /* ignore */ }
  }
}

export function downloadText(filename: string, text: string, mime = 'text/plain;charset=utf-8'): void {
  const blob = new Blob([text], { type: mime });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.rel = 'noopener';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to textarea approach
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch {
    return false;
  }
}
