export interface GitHubUser {
  login: string;
  avatar_url: string;
  html_url: string;
  name: string | null;
  bio: string | null;
  followers: number;
  following?: number | null;
  company?: string | null;
  location?: string | null;
  public_repos?: number | null;
}

export interface GitHubIssueUser {
  login: string;
  avatar_url: string;
  html_url: string;
}

export interface GitHubIssue {
  number: number;
  title: string;
  body: string | null;
  created_at: string;
  comments: number;
  html_url: string;
  user: GitHubIssueUser | null;
  pull_request?: { url: string };
}

export interface GitHubSearchResponse {
  total_count: number;
  incomplete_results: boolean;
  items: GitHubIssue[];
}
