import { Link, useParams } from 'react-router-dom';

import { Cover } from '../components/Cover';
import { ErrorState } from '../components/ErrorState';
import { LoadingState } from '../components/LoadingState';
import { MarkdownContent } from '../components/MarkdownContent';
import {
  ArrowLeftIcon,
  CalendarIcon,
  CommentIcon,
  ExternalLinkIcon,
  UserIcon,
} from '../components/icons';
import { useGithubIssue } from '../hooks/useGithubIssue';
import { formatCount, formatFullDate, formatRelativeDate } from '../utils/date';

export default function Post() {
  const { number } = useParams<{ number: string }>();
  const issueNumber = number && /^\d+$/.test(number) ? Number(number) : null;
  const { data, loading, error, retry } = useGithubIssue(issueNumber);

  return (
    <div className="min-h-screen bg-page">
      <Cover />

      <main
        id="conteudo"
        className="relative z-10 mx-auto -mt-14 w-full max-w-[864px] px-4 pb-16 sm:-mt-[88px] sm:px-6 lg:px-0"
      >
        {loading && !data ? <LoadingState variant="post" /> : null}

        {!loading && error ? (
          <ErrorState context="post" error={error} onRetry={retry} />
        ) : null}

        {data ? (
          <article aria-labelledby="post-title">
            <header className="rounded-card bg-surface p-6 shadow-[0_2px_28px_rgba(0,0,0,0.2)] sm:p-8">
              <Link
                to="/"
                className="inline-flex items-center gap-2 rounded text-xs font-bold uppercase tracking-wide text-brand hover:underline"
              >
                <ArrowLeftIcon className="size-4" />
                Voltar
              </Link>

              <h1
                id="post-title"
                className="mt-4 text-2xl font-bold leading-snug text-strong"
              >
                {data.title}
              </h1>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-soft sm:text-base">
                <span className="inline-flex items-center gap-2">
                  {data.user ? (
                    <img
                      src={data.user.avatar_url}
                      alt=""
                      width={24}
                      height={24}
                      loading="lazy"
                      className="size-6 rounded-full ring-1 ring-border"
                    />
                  ) : (
                    <UserIcon className="size-[18px] text-muted" />
                  )}
                  <span>@{data.user?.login ?? 'autor desconhecido'}</span>
                </span>

                <time
                  dateTime={data.created_at}
                  title={formatFullDate(data.created_at)}
                  className="inline-flex items-center gap-2"
                >
                  <CalendarIcon className="size-[18px] text-muted" />
                  {formatRelativeDate(data.created_at)}
                </time>

                <span className="inline-flex items-center gap-2">
                  <CommentIcon className="size-[18px] text-muted" />
                  {formatCount(data.comments, 'comentário', 'comentários')}
                </span>

                <a
                  href={data.html_url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="ml-auto inline-flex items-center gap-2 rounded text-xs font-bold uppercase tracking-wide text-brand hover:underline"
                >
                  Ver no GitHub
                  <ExternalLinkIcon className="size-3" />
                </a>
              </div>
            </header>

            <div className="px-1 py-10 sm:px-8">
              {data.body?.trim() ? (
                <MarkdownContent content={data.body} />
              ) : (
                <p className="rounded-card border border-border bg-card p-6 text-subtle">
                  Esta publicação não possui conteúdo.
                </p>
              )}
            </div>

            <Link
              to="/"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-border px-4 text-sm font-bold text-soft transition-colors hover:border-brand hover:text-strong"
            >
              <ArrowLeftIcon className="size-4" />
              Voltar para a home
            </Link>
          </article>
        ) : null}
      </main>
    </div>
  );
}
