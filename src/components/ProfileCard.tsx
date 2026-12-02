import type { GitHubUser } from '../types/github';
import { formatCount } from '../utils/date';
import { BuildingIcon, ExternalLinkIcon, UserIcon, UsersIcon } from './icons';

interface ProfileCardProps {
  user: GitHubUser;
}

export function ProfileCard({ user }: ProfileCardProps) {
  const displayName = user.name?.trim() || user.login;
  const bio = user.bio?.trim() || 'Este perfil ainda não possui uma bio.';

  return (
    <section
      aria-labelledby="profile-name"
      className="rounded-card bg-surface p-6 shadow-[0_2px_28px_rgba(0,0,0,0.2)] sm:p-8"
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
        <img
          src={user.avatar_url}
          alt={`Avatar de ${displayName}`}
          width={148}
          height={148}
          loading="lazy"
          className="size-24 shrink-0 rounded-lg object-cover ring-1 ring-border sm:size-[148px]"
        />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <h1 id="profile-name" className="text-2xl font-bold leading-snug text-strong">
              {displayName}
            </h1>
            <a
              href={user.html_url}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 rounded text-xs font-bold uppercase tracking-wide text-brand hover:underline"
            >
              github
              <ExternalLinkIcon className="size-3" />
            </a>
          </div>

          <p className="mt-2 max-w-[612px] text-base leading-relaxed text-subtle">{bio}</p>

          <ul className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-base text-soft">
            <li className="inline-flex items-center gap-2">
              <UserIcon className="size-[18px] shrink-0 text-muted" />
              <span>@{user.login}</span>
            </li>
            {user.company ? (
              <li className="inline-flex items-center gap-2">
                <BuildingIcon className="size-[18px] shrink-0 text-muted" />
                <span>{user.company}</span>
              </li>
            ) : null}
            <li className="inline-flex items-center gap-2">
              <UsersIcon className="size-[18px] shrink-0 text-muted" />
              <span>{formatCount(user.followers, 'seguidor', 'seguidores')}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
