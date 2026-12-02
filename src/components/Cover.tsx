import { Link } from 'react-router-dom';

import { APP_NAME } from '../config/github';
import { TerminalIcon } from './icons';

export function Cover() {
  return (
    <header className="relative h-[220px] overflow-hidden bg-surface sm:h-[296px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 size-64 rounded-full bg-brand/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-20 size-56 rounded-full bg-brand/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-24 h-px bg-gradient-to-r from-transparent via-brand/40 to-transparent"
      />

      <div className="absolute inset-x-0 top-10 flex justify-center px-4 sm:top-16">
        <Link
          to="/"
          aria-label={`${APP_NAME} — ir para a página inicial`}
          className="flex flex-col items-center gap-3 rounded-lg px-2 py-1 no-underline"
        >
          <TerminalIcon className="size-10 text-brand" />
          <span className="text-2xl font-bold uppercase tracking-[0.08em] text-strong">
            {APP_NAME}
          </span>
        </Link>
      </div>
    </header>
  );
}
