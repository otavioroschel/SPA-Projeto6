import { assertGithubConfigured, githubConfig } from '../config/github';
import type {
  GitHubIssue,
  GitHubIssueUser,
  GitHubSearchResponse,
  GitHubUser,
} from '../types/github';
import { api, normalizeApiError } from './api';
import { ApiError } from './errors';

export const DEFAULT_PER_PAGE = 6;

function invalidResponse(): ApiError {
  return new ApiError('invalid-response', 'A API do GitHub retornou dados em um formato inesperado.');
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function readString(value: unknown, field: string): string {
  if (typeof value !== 'string') {
    throw new ApiError(
      'invalid-response',
      `A API do GitHub retornou um campo inválido (${field}).`,
    );
  }
  return value;
}

function readNullableString(value: unknown): string | null {
  return typeof value === 'string' ? value : null;
}

function readNumber(value: unknown, field: string): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new ApiError(
      'invalid-response',
      `A API do GitHub retornou um campo numérico inválido (${field}).`,
    );
  }
  return value;
}

function parseIssueUser(value: unknown): GitHubIssueUser | null {
  if (value == null) return null;
  if (!isRecord(value)) throw invalidResponse();

  return {
    login: readString(value.login, 'user.login'),
    avatar_url: readString(value.avatar_url, 'user.avatar_url'),
    html_url: readString(value.html_url, 'user.html_url'),
  };
}

export function parseGitHubUser(value: unknown): GitHubUser {
  if (!isRecord(value)) throw invalidResponse();

  const followers = value.followers;
  return {
    login: readString(value.login, 'login'),
    avatar_url: readString(value.avatar_url, 'avatar_url'),
    html_url: readString(value.html_url, 'html_url'),
    name: readNullableString(value.name),
    bio: readNullableString(value.bio),
    followers: typeof followers === 'number' && Number.isFinite(followers) ? followers : 0,
    following:
      typeof value.following === 'number' && Number.isFinite(value.following)
        ? value.following
        : null,
    company: readNullableString(value.company),
    location: readNullableString(value.location),
    public_repos:
      typeof value.public_repos === 'number' && Number.isFinite(value.public_repos)
        ? value.public_repos
        : null,
  };
}

export function parseGitHubIssue(value: unknown): GitHubIssue {
  if (!isRecord(value)) throw invalidResponse();

  const pullRequest = isRecord(value.pull_request)
    ? { url: readString(value.pull_request.url, 'pull_request.url') }
    : undefined;

  return {
    number: readNumber(value.number, 'number'),
    title: readString(value.title, 'title'),
    body: readNullableString(value.body),
    created_at: readString(value.created_at, 'created_at'),
    comments: readNumber(value.comments, 'comments'),
    html_url: readString(value.html_url, 'html_url'),
    user: parseIssueUser(value.user),
    pull_request: pullRequest,
  };
}

export function buildIssueSearchQuery(term: string): string {
  assertGithubConfigured();
  const repository = `repo:${githubConfig.username}/${githubConfig.repo} is:issue`;
  const normalized = term.trim().replace(/\s+/g, ' ');
  return normalized ? `${repository} ${normalized}` : repository;
}

export async function getGithubProfile(signal?: AbortSignal): Promise<GitHubUser> {
  assertGithubConfigured();
  try {
    const response = await api.get<unknown>(`/users/${encodeURIComponent(githubConfig.username)}`, {
      signal,
    });
    return parseGitHubUser(response.data);
  } catch (error) {
    throw normalizeApiError(error);
  }
}

export interface SearchIssuesOptions {
  term: string;
  page: number;
  perPage?: number;
  signal?: AbortSignal;
}

export async function searchGithubIssues({
  term,
  page,
  perPage = DEFAULT_PER_PAGE,
  signal,
}: SearchIssuesOptions): Promise<GitHubSearchResponse> {
  try {
    const response = await api.get<unknown>('/search/issues', {
      params: {
        q: buildIssueSearchQuery(term),
        sort: 'created',
        order: 'desc',
        page: Math.max(1, Math.trunc(page)),
        per_page: Math.max(1, Math.trunc(perPage)),
      },
      signal,
    });

    const data = response.data;
    if (!isRecord(data) || !Array.isArray(data.items)) throw invalidResponse();

    return {
      total_count: readNumber(data.total_count, 'total_count'),
      incomplete_results: Boolean(data.incomplete_results),
      items: data.items
        .map(parseGitHubIssue)
        .filter((issue) => issue.pull_request === undefined),
    };
  } catch (error) {
    throw normalizeApiError(error);
  }
}

export async function getGithubIssue(number: number, signal?: AbortSignal): Promise<GitHubIssue> {
  assertGithubConfigured();
  try {
    const response = await api.get<unknown>(
      `/repos/${encodeURIComponent(githubConfig.username)}/${encodeURIComponent(githubConfig.repo)}/issues/${number}`,
      { signal },
    );
    return parseGitHubIssue(response.data);
  } catch (error) {
    throw normalizeApiError(error);
  }
}
