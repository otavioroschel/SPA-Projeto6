import { InboxIcon } from './icons';

interface EmptyStateProps {
  searching: boolean;
}

export function EmptyState({ searching }: EmptyStateProps) {
  return (
    <div role="status" className="rounded-card border border-border bg-card/60 p-8 text-center">
      <InboxIcon className="mx-auto size-8 text-muted" />
      <h2 className="mt-4 text-xl font-bold text-strong">
        {searching ? 'Nenhuma publicação encontrada' : 'Nenhuma publicação disponível'}
      </h2>
      <p className="mx-auto mt-2 max-w-xl text-base leading-relaxed text-subtle">
        {searching
          ? 'Tente outro termo ou limpe a busca para ver as publicações mais recentes.'
          : 'O repositório configurado ainda não possui issues publicadas.'}
      </p>
    </div>
  );
}
