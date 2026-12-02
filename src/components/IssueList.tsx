import type { GitHubIssue } from '../types/github';
import { IssueCard } from './IssueCard';

interface IssueListProps {
  issues: GitHubIssue[];
}

export function IssueList({ issues }: IssueListProps) {
  return (
    <ul aria-label="Publicações" className="grid grid-cols-1 gap-8 md:grid-cols-2">
      {issues.map((issue) => (
        <IssueCard key={issue.number} issue={issue} />
      ))}
    </ul>
  );
}
