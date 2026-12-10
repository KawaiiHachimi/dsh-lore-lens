export class ProviderError extends Error {
    kind;
    providerId;
    status;
    retryable;
    details;
    constructor(providerId, kind, message, options = {}) {
        super(message, options.cause === undefined ? undefined : { cause: options.cause });
        this.name = 'ProviderError';
        this.providerId = providerId;
        this.kind = kind;
        this.status = options.status;
        this.retryable = options.retryable ?? ['rate_limited', 'network', 'timeout', 'http'].includes(kind);
        this.details = options.details;
    }
}
export function isAbortLike(error) {
    if (error instanceof ProviderError && error.kind === 'aborted')
        return true;
    if (error instanceof Error && (error.name === 'AbortError' || error.name === 'TimeoutError'))
        return true;
    return false;
}
