import { CloseIcon, SearchIcon } from './icons';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  isBusy?: boolean;
}

export function SearchInput({ value, onChange, isBusy = false }: SearchInputProps) {
  return (
    <form role="search" onSubmit={(event) => event.preventDefault()} className="relative w-full">
      <label htmlFor="search-input" className="sr-only">
        Buscar publicações
      </label>
      <SearchIcon
        className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted"
      />
      <input
        id="search-input"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Buscar conteúdo"
        autoComplete="off"
        aria-describedby="search-hint"
        className="h-[50px] w-full rounded-md border border-border bg-[#040f1a] py-3 pl-12 pr-12 text-base text-strong placeholder:text-muted focus:border-brand"
      />
      {value ? (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Limpar busca"
          className="absolute right-2 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-muted transition-colors hover:text-strong"
        >
          <CloseIcon className="size-5" />
        </button>
      ) : null}
      <p id="search-hint" className="sr-only">
        A busca consulta as issues do repositório configurado. Os resultados aparecem após uma breve
        pausa na digitação.
      </p>
      {isBusy ? (
        <span role="status" className="sr-only">
          Buscando publicações
        </span>
      ) : null}
    </form>
  );
}
