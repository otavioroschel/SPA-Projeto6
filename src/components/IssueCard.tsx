import { Link } from 'react-router-dom';

import type { GitHubIssue } from '../types/github';
import { formatCount, formatFullDate, formatRelativeDate } from '../utils/date';
import { stripMarkdown } from '../utils/text';
import { CommentIcon } from './icons';

interface IssueCardProps {
  issue: GitHubIssue;
}

export function IssueCard({ issue }: IssueCardProps) {
  const summary = stripMarkdown(issue.body, 220) || 'Esta publicação não possui um resumo.';

  return (
    <li className="h-full">
      <Link
        to={`/post/${issue.number}`}
        aria-label={`Ler publicação: ${issue.title}`}
        className="group flex h-full min-h-[260px] flex-col rounded-card border border-transparent bg-card p-6 transition-colors hover:border-brand/60 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <h3 className="line-clamp-2 text-xl font-bold leading-snug text-strong">{issue.title}</h3>
          <time
            dateTime={issue.created_at}
            title={formatFullDate(issue.created_at)}
            className="shrink-0 whitespace-nowrap pt-1 text-sm text-muted"
          >
            {formatRelativeDate(issue.created_at)}
          </time>
        </div>

        <p className="mt-4 line-clamp-4 flex-1 text-base leading-relaxed text-subtle">{summary}</p>

        <p className="mt-6 inline-flex items-center gap-2 text-sm text-muted">
          <CommentIcon className="size-4" />
          {formatCount(issue.comments, 'comentário', 'comentários')}
        </p>
      </Link>
    </li>
  );
}
