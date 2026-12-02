import type { GitHubIssue, GitHubSearchResponse, GitHubUser } from '../types/github';

export const testUser: GitHubUser = {
  login: 'test-user',
  avatar_url: 'https://example.com/avatar.png',
  html_url: 'https://github.com/test-user',
  name: 'Test User',
  bio: 'Bio de teste',
  followers: 42,
  following: 7,
  company: 'SENAC',
  location: 'Brasil',
  public_repos: 10,
};

export function makeIssue(number: number, overrides: Partial<GitHubIssue> = {}): GitHubIssue {
  return {
    number,
    title: `Publicação ${number}`,
    body: `Resumo da publicação ${number}. Conteúdo em **Markdown**.`,
    created_at: new Date().toISOString(),
    comments: number,
    html_url: `https://github.com/test-user/test-repo/issues/${number}`,
    user: {
      login: 'test-user',
      avatar_url: 'https://example.com/avatar.png',
      html_url: 'https://github.com/test-user',
    },
    ...overrides,
  };
}

export function makeSearchResponse(
  items: GitHubIssue[],
  totalCount = items.length,
): GitHubSearchResponse {
  return {
    total_count: totalCount,
    incomplete_results: false,
    items,
  };
}
