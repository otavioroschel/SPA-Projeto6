type LoadingVariant = 'profile' | 'list' | 'post';

interface LoadingStateProps {
  variant?: LoadingVariant;
  label?: string;
  cards?: number;
}

const DEFAULT_LABELS: Record<LoadingVariant, string> = {
  profile: 'Carregando perfil…',
  list: 'Carregando publicações…',
  post: 'Carregando publicação…',
};

export function LoadingState({ variant = 'list', label, cards = 6 }: LoadingStateProps) {
  const accessibleLabel = label ?? DEFAULT_LABELS[variant];

  return (
    <div role="status" aria-live="polite" aria-busy="true" className="w-full">
      <span className="sr-only">{accessibleLabel}</span>

      {variant === 'profile' ? (
        <div
          aria-hidden="true"
          className="h-[212px] animate-pulse rounded-card bg-surface motion-reduce:animate-none"
        />
      ) : null}

      {variant === 'post' ? (
        <div
          aria-hidden="true"
          className="animate-pulse rounded-card bg-surface p-6 shadow-[0_2px_28px_rgba(0,0,0,0.2)] motion-reduce:animate-none sm:p-8"
        >
          <div className="h-4 w-24 rounded bg-border" />
          <div className="mt-5 h-8 w-4/5 rounded bg-border" />
          <div className="mt-6 h-4 w-1/2 rounded bg-border/70" />
        </div>
      ) : null}

      {variant === 'list' ? (
        <ul aria-hidden="true" className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {Array.from({ length: cards }, (_, index) => (
            <li
              key={index}
              className="min-h-[260px] animate-pulse rounded-card bg-card p-8 motion-reduce:animate-none"
            >
              <div className="h-5 w-2/3 rounded bg-border" />
              <div className="mt-6 space-y-3">
                <div className="h-4 w-full rounded bg-border/70" />
                <div className="h-4 w-11/12 rounded bg-border/70" />
                <div className="h-4 w-9/12 rounded bg-border/70" />
              </div>
              <div className="mt-8 h-4 w-28 rounded bg-border/70" />
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
