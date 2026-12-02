import axios from 'axios';

import { ApiError } from './errors';

const RATE_LIMIT_STATUS = new Set([403, 429]);

export const api = axios.create({
  baseURL: 'https://api.github.com',
  timeout: 15_000,
  headers: {
    Accept: 'application/vnd.github+json',
  },
});

function readHeader(headers: unknown, name: string): string | null {
  if (!headers || typeof headers !== 'object') return null;

  const maybeGet = (headers as { get?: unknown }).get;
  if (typeof maybeGet === 'function') {
    const value = (headers as { get: (key: string) => unknown }).get(name);
    return value == null ? null : String(value);
  }

  const record = headers as Record<string, unknown>;
  const value = record[name] ?? record[name.toLowerCase()];
  return value == null ? null : String(value);
}

function readRateLimitReset(headers: unknown): Date | null {
  const raw = readHeader(headers, 'x-ratelimit-reset');
  if (!raw) return null;
  const seconds = Number(raw);
  if (!Number.isFinite(seconds) || seconds <= 0) return null;
  return new Date(seconds * 1000);
}

function readRetryAfter(headers: unknown): number | null {
  const raw = readHeader(headers, 'retry-after');
  if (!raw) return null;
  const seconds = Number(raw);
  return Number.isFinite(seconds) && seconds >= 0 ? seconds : null;
}

function readApiMessage(data: unknown): string | null {
  if (!data || typeof data !== 'object') return null;
  const message = (data as { message?: unknown }).message;
  return typeof message === 'string' && message.trim() ? message : null;
}

/**
 * Converte qualquer falha em um `ApiError` discriminado para a interface.
 */
export function normalizeApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error;

  if (axios.isCancel(error)) {
    return new ApiError('cancelled', 'Requisição cancelada.');
  }

  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return new ApiError(
        'network',
        'Não foi possível conectar à API do GitHub. Verifique sua conexão e tente novamente.',
      );
    }

    const { status, headers, data } = error.response;
    const resetAt = readRateLimitReset(headers);
    const retryAfterSeconds = readRetryAfter(headers);
    const apiMessage = readApiMessage(data);

    if (status === 404) {
      return new ApiError('not-found', 'O recurso solicitado não foi encontrado.', {
        status,
        resetAt,
        retryAfterSeconds,
      });
    }

    if (RATE_LIMIT_STATUS.has(status)) {
      return new ApiError(
        'rate-limit',
        'O limite de requisições da API pública do GitHub foi atingido.',
        { status, resetAt, retryAfterSeconds },
      );
    }

    if (status === 401) {
      return new ApiError('forbidden', 'Acesso não autorizado à API do GitHub.', {
        status,
        resetAt,
        retryAfterSeconds,
      });
    }

    if (status >= 500) {
      return new ApiError('server', 'A API do GitHub está indisponível no momento.', {
        status,
        resetAt,
        retryAfterSeconds,
      });
    }

    return new ApiError(
      'unknown',
      apiMessage ?? 'A API do GitHub retornou um erro inesperado.',
      { status, resetAt, retryAfterSeconds },
    );
  }

  return new ApiError('unknown', 'Ocorreu um erro inesperado ao consultar o GitHub.');
}
