import { ChevronLeftIcon, ChevronRightIcon } from './icons';

interface PaginationProps {
  page: number;
  totalPages: number;
  totalCount: number;
  perPage: number;
  onPageChange: (page: number) => void;
}

export function Pagination({
  page,
  totalPages,
  totalCount,
  perPage,
  onPageChange,
}: PaginationProps) {
  const firstItem = totalCount === 0 ? 0 : (page - 1) * perPage + 1;
  const lastItem = Math.min(page * perPage, totalCount);
  const isFirstPage = page <= 1;
  const isLastPage = page >= totalPages;

  const buttonClasses =
    'inline-flex h-10 items-center gap-1 rounded-md border border-border bg-card px-3 text-sm font-bold text-soft transition-colors hover:border-brand hover:text-strong disabled:cursor-not-allowed disabled:border-border/60 disabled:text-muted/60 disabled:hover:border-border/60 disabled:hover:text-muted/60';

  return (
    <nav
      aria-label="Paginação das publicações"
      className="flex flex-col items-center justify-between gap-4 sm:flex-row"
    >
      <p className="text-sm text-muted" aria-live="polite">
        Mostrando {firstItem}–{lastItem} de {totalCount}
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={isFirstPage}
          className={buttonClasses}
        >
          <ChevronLeftIcon className="size-4" />
          Anterior
        </button>

        <span aria-current="page" className="px-2 text-sm font-bold text-soft">
          Página {page} de {totalPages}
        </span>

        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={isLastPage}
          className={buttonClasses}
        >
          Próxima
          <ChevronRightIcon className="size-4" />
        </button>
      </div>
    </nav>
  );
}
