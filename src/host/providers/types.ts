/** Unified mail source provider contract and failures. */
import type { MailSummary, ProviderCapabilities, ProviderId, ProviderProbe } from '../../shared/types.js';

export type ProviderFailureKind =
  | 'anubis'
  | 'rate_limited'
  | 'forbidden'
  | 'network'
  | 'timeout'
  | 'not_found'
  | 'http'
  | 'parse'
  | 'unsupported'
  | 'aborted'
  | 'unknown';

export class ProviderError extends Error {
  readonly kind: ProviderFailureKind;
  readonly providerId: ProviderId;
  readonly status?: number;
  readonly retryable: boolean;
  readonly details?: Record<string, unknown>;

  constructor(providerId: ProviderId, kind: ProviderFailureKind, message: string, options: { status?: number; retryable?: boolean; details?: Record<string, unknown>; cause?: unknown } = {}) {
    super(message, options.cause === undefined ? undefined : { cause: options.cause });
    this.name = 'ProviderError';
    this.providerId = providerId;
    this.kind = kind;
    this.status = options.status;
    this.retryable = options.retryable ?? ['rate_limited', 'network', 'timeout', 'http'].includes(kind);
    this.details = options.details;
  }
}

export function isAbortLike(error: unknown): boolean {
  if (error instanceof ProviderError && error.kind === 'aborted') return true;
  if (error instanceof Error && (error.name === 'AbortError' || error.name === 'TimeoutError')) return true;
  return false;
}

export interface RawFetchResult {
  bytes: Buffer;
  sourceUrl?: string;
  archiveNote?: string;
}

export interface OlderResult {
  items: MailSummary[];
  cursor?: string;
  done: boolean;
}

export interface RemoteSearchOptions {
  offset?: number;
  limit?: number;
}

export interface RemoteSearchResponse {
  items: MailSummary[];
  nextOffset?: number;
  translatedQuery: string;
}

export interface MailSourceProvider {
  readonly id: ProviderId;
  readonly name: string;
  readonly capabilities: ProviderCapabilities;
  probe(signal?: AbortSignal): Promise<ProviderProbe>;
  recent(list: string, options: { limit?: number }, signal?: AbortSignal): Promise<MailSummary[]>;
  older(list: string, cursor: string | undefined, limit: number, signal?: AbortSignal): Promise<OlderResult>;
  fetchRaw(list: string, id: string, signal?: AbortSignal): Promise<RawFetchResult>;
  fetchThread(list: string, id: string, signal?: AbortSignal): Promise<Buffer>;
  search(list: string, translatedQuery: string, options: RemoteSearchOptions, signal?: AbortSignal): Promise<RemoteSearchResponse>;
  dispose(): void;
}
