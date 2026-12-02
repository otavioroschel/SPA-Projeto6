import { ApiError } from '../services/errors';

const env = import.meta.env;

const username = (env.VITE_GITHUB_USERNAME ?? '').trim();
const repo = (env.VITE_GITHUB_REPO ?? '').trim();

/**
 * Configuração pública do blog. Não armazene tokens ou segredos aqui:
 * variáveis `VITE_*` são incorporadas ao bundle do navegador.
 */
export const githubConfig = Object.freeze({
  username,
  repo,
});

export const isGithubConfigured = username.length > 0 && repo.length > 0;

export const APP_NAME = 'GitHub Blog';

export function assertGithubConfigured(): void {
  if (!isGithubConfigured) {
    throw new ApiError(
      'config',
      'Configure VITE_GITHUB_USERNAME e VITE_GITHUB_REPO em um arquivo .env para carregar o blog.',
    );
  }
}
