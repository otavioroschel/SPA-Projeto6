export type ApiErrorKind =
  | 'not-found'
  | 'rate-limit'
  | 'network'
  | 'invalid-response'
  | 'forbidden'
  | 'server'
  | 'unknown'
  | 'config'
  | 'cancelled';

export interface ApiErrorOptions {
  status?: number;
  resetAt?: Date | null;
  retryAfterSeconds?: number | null;
}

export class ApiError extends Error {
  readonly kind: ApiErrorKind;
  readonly status?: number;
  readonly resetAt?: Date | null;
  readonly retryAfterSeconds?: number | null;

  constructor(kind: ApiErrorKind, message: string, options: ApiErrorOptions = {}) {
    super(message);
    this.name = 'ApiError';
    this.kind = kind;
    this.status = options.status;
    this.resetAt = options.resetAt ?? null;
    this.retryAfterSeconds = options.retryAfterSeconds ?? null;
    Object.setPrototypeOf(this, ApiError.prototype);
  }
}

export function isApiError(value: unknown): value is ApiError {
  return value instanceof ApiError;
}
