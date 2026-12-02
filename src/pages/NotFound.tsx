import { Link } from 'react-router-dom';

import { Cover } from '../components/Cover';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-page">
      <Cover />

      <main
        id="conteudo"
        className="relative z-10 mx-auto -mt-14 w-full max-w-[864px] px-4 pb-16 sm:-mt-[88px] sm:px-6 lg:px-0"
      >
        <div className="rounded-card border border-border bg-surface p-8 text-center shadow-[0_2px_28px_rgba(0,0,0,0.2)]">
          <p className="text-6xl font-bold text-brand">404</p>
          <h1 className="mt-4 text-2xl font-bold text-strong">Página não encontrada</h1>
          <p className="mx-auto mt-2 max-w-xl text-base leading-relaxed text-subtle">
            O endereço acessado não existe. Volte para a página inicial para ver as publicações.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex h-10 items-center justify-center rounded-md bg-brand px-4 text-sm font-bold text-[#040f1a] transition-colors hover:bg-brand/90"
          >
            Voltar para a home
          </Link>
        </div>
      </main>
    </div>
  );
}
