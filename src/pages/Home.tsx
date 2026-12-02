import { EmptyState } from '../components/EmptyState';
import { ErrorState } from '../components/ErrorState';
import { IssueList } from '../components/IssueList';
import { LoadingState } from '../components/LoadingState';
import { Pagination } from '../components/Pagination';
import { ProfileCard } from '../components/ProfileCard';
import { SearchInput } from '../components/SearchInput';
import { Cover } from '../components/Cover';
import { useGithubIssues } from '../hooks/useGithubIssues';
import { useGithubProfile } from '../hooks/useGithubProfile';
import { formatCount } from '../utils/date';

export default function Home() {
  const profile = useGithubProfile();
  const issues = useGithubIssues();

  const hasItems = issues.items.length > 0;
  const showInitialLoading =
    !issues.error && !hasItems && (issues.loading || issues.isDebouncing);

  let publicationCount = formatCount(issues.totalCount, 'publicação', 'publicações');
  if (issues.error) {
    publicationCount = 'Indisponível';
  } else if (issues.loading && !hasItems) {
    publicationCount = 'Carregando…';
  }

  return (
    <div className="min-h-screen bg-page">
      <Cover />

      <main
        id="conteudo"
        className="relative z-10 mx-auto -mt-14 w-full max-w-[864px] px-4 pb-16 sm:-mt-[88px] sm:px-6 lg:px-0"
      >
        <h1 className="sr-only">GitHub Blog — publicações do perfil</h1>

        {profile.loading && !profile.data ? <LoadingState variant="profile" /> : null}

        {!profile.loading && profile.error ? (
          <ErrorState context="profile" error={profile.error} onRetry={profile.retry} />
        ) : null}

        {profile.data ? <ProfileCard user={profile.data} /> : null}

        <section aria-labelledby="posts-heading" className="mt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="posts-heading" className="text-lg font-bold text-soft">
              Publicações
            </h2>
            <p className="text-sm text-muted" aria-live="polite">
              {publicationCount}
            </p>
          </div>

          <div className="mt-4">
            <SearchInput
              value={issues.query}
              onChange={issues.setQuery}
              isBusy={issues.isDebouncing}
            />
          </div>

          <div className="mt-8" aria-busy={issues.loading || issues.isDebouncing}>
            {issues.error ? (
              <ErrorState context="issues" error={issues.error} onRetry={issues.retry} />
            ) : showInitialLoading ? (
              <LoadingState variant="list" />
            ) : hasItems ? (
              <IssueList issues={issues.items} />
            ) : (
              <EmptyState searching={issues.query.trim().length > 0} />
            )}
          </div>

          {hasItems && !issues.error ? (
            <div className="mt-8">
              <Pagination
                page={issues.page}
                totalPages={issues.totalPages}
                totalCount={issues.totalCount}
                perPage={issues.perPage}
                onPageChange={issues.setPage}
              />
            </div>
          ) : null}

          {issues.incompleteResults ? (
            <p className="mt-4 text-xs text-muted">
              A busca do GitHub pode ter retornado resultados incompletos.
            </p>
          ) : null}
        </section>
      </main>
    </div>
  );
}
