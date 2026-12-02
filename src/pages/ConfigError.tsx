import { TerminalIcon } from '../components/icons';

export function ConfigError() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-page px-4 py-16">
      <div className="w-full max-w-xl rounded-card border border-border bg-surface p-8 text-center shadow-[0_2px_28px_rgba(0,0,0,0.2)]">
        <TerminalIcon className="mx-auto size-10 text-brand" />
        <h1 className="mt-4 text-2xl font-bold text-strong">Configuração necessária</h1>
        <p className="mt-3 text-base leading-relaxed text-subtle">
          Defina o usuário e o repositório público que contêm as publicações do blog.
        </p>
        <ol className="mx-auto mt-6 max-w-md space-y-2 text-left text-sm text-soft">
          <li>
            <code className="rounded bg-card px-2 py-1 font-mono text-xs text-brand">
              VITE_GITHUB_USERNAME
            </code>
          </li>
          <li>
            <code className="rounded bg-card px-2 py-1 font-mono text-xs text-brand">
              VITE_GITHUB_REPO
            </code>
          </li>
        </ol>
        <p className="mt-6 text-sm leading-relaxed text-muted">
          Crie um arquivo <code className="font-mono text-soft">.env</code> a partir de{' '}
          <code className="font-mono text-soft">.env.example</code> e reinicie o servidor de
          desenvolvimento. Esses valores são públicos e não devem conter tokens.
        </p>
      </div>
    </main>
  );
}
