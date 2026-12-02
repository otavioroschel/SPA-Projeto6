import { describe, expect, it } from 'vitest';

import { normalizeApiError } from './api';
import { buildIssueSearchQuery } from './github';

function axiosError(
  status: number,
  headers: Record<string, string> = {},
  data: unknown = {},
): unknown {
  return {
    isAxiosError: true,
    response: { status, headers, data },
  };
}

describe('buildIssueSearchQuery', () => {
  it('sempre inclui repositório e is:issue', () => {
    expect(buildIssueSearchQuery('')).toBe('repo:test-user/test-repo is:issue');
  });

  it('normaliza espaços e preserva o termo pesquisado', () => {
    expect(buildIssueSearchQuery('  react   hooks  ')).toBe(
      'repo:test-user/test-repo is:issue react hooks',
    );
  });
});

describe('normalizeApiError', () => {
  it('distingue 404', () => {
    expect(normalizeApiError(axiosError(404)).kind).toBe('not-found');
  });

  it('distingue rate limit em 403 e 429', () => {
    const resetAt = new Date('2030-01-01T00:00:00Z');
    const resetSeconds = Math.floor(resetAt.getTime() / 1000);

    const forbidden = normalizeApiError(
      axiosError(403, { 'x-ratelimit-reset': String(resetSeconds) }),
    );
    expect(forbidden.kind).toBe('rate-limit');
    expect(forbidden.resetAt?.toISOString()).toBe(resetAt.toISOString());

    expect(normalizeApiError(axiosError(429)).kind).toBe('rate-limit');
  });

  it('distingue falha de rede', () => {
    expect(normalizeApiError({ isAxiosError: true }).kind).toBe('network');
  });

  it('distingue erro interno do GitHub', () => {
    expect(normalizeApiError(axiosError(500)).kind).toBe('server');
  });
});
