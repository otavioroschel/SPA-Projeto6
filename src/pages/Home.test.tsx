import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ApiError } from '../services/errors';
import { getGithubProfile, searchGithubIssues } from '../services/github';
import type * as GithubService from '../services/github';
import { makeIssue, makeSearchResponse, testUser } from '../test/fixtures';
import Home from './Home';

vi.mock('../services/github', async (importOriginal) => {
  const actual = await importOriginal<typeof GithubService>();
  return {
    ...actual,
    getGithubProfile: vi.fn(),
    searchGithubIssues: vi.fn(),
  };
});

const profileMock = vi.mocked(getGithubProfile);
const searchMock = vi.mocked(searchGithubIssues);

function renderHome() {
  return render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>,
  );
}

describe('Home — busca e paginação', () => {
  beforeEach(() => {
    profileMock.mockResolvedValue(testUser);
    searchMock.mockResolvedValue(makeSearchResponse([makeIssue(1)], 1));
  });

  it('carrega as publicações iniciais usando page e per_page reais', async () => {
    renderHome();

    expect(await screen.findByText('Publicação 1')).toBeInTheDocument();
    expect(searchMock).toHaveBeenCalledWith(
      expect.objectContaining({ term: '', page: 1, perPage: 6 }),
    );
  });

  it('aplica debounce e reinicia na página 1 ao digitar', async () => {
    const user = userEvent.setup();

    renderHome();
    await screen.findByText('Publicação 1');
    expect(searchMock).toHaveBeenCalledTimes(1);

    await user.type(screen.getByLabelText('Buscar publicações'), 'react');

    await waitFor(() => expect(searchMock).toHaveBeenCalledTimes(2), { timeout: 3000 });
    expect(searchMock).toHaveBeenLastCalledWith(
      expect.objectContaining({ term: 'react', page: 1, perPage: 6 }),
    );
  });

  it('pagina no servidor ao avançar e recua ao buscar um novo termo', async () => {
    searchMock.mockImplementation(async ({ page }) =>
      makeSearchResponse([makeIssue(page === 1 ? 1 : 7)], 12),
    );
    const user = userEvent.setup();

    renderHome();
    await screen.findByText('Publicação 1');
    expect(screen.getByText('Página 1 de 2')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Próxima/ }));

    await waitFor(() =>
      expect(searchMock).toHaveBeenLastCalledWith(
        expect.objectContaining({ page: 2, perPage: 6 }),
      ),
    );
    expect(await screen.findByText('Publicação 7')).toBeInTheDocument();
    expect(screen.getByText('Página 2 de 2')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Próxima/ })).toBeDisabled();

    await user.type(screen.getByLabelText('Buscar publicações'), 'hooks');

    await waitFor(() =>
      expect(searchMock).toHaveBeenLastCalledWith(
        expect.objectContaining({ term: 'hooks', page: 1 }),
      ),
    );
  });
});

describe('Home — falhas', () => {
  beforeEach(() => {
    profileMock.mockResolvedValue(testUser);
  });

  it('exibe mensagem de rate limit e permite tentar novamente', async () => {
    searchMock
      .mockRejectedValueOnce(
        new ApiError('rate-limit', 'limite', { resetAt: new Date(Date.now() + 60_000) }),
      )
      .mockResolvedValueOnce(makeSearchResponse([makeIssue(1)], 1));
    const user = userEvent.setup();

    renderHome();

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(/Limite de requisições atingido/i);

    await user.click(screen.getByRole('button', { name: 'Tentar novamente' }));

    expect(await screen.findByText('Publicação 1')).toBeInTheDocument();
  });

  it('distingue erro de rede de uma lista vazia', async () => {
    searchMock.mockRejectedValueOnce(new ApiError('network', 'sem rede'));

    renderHome();

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(/Falha de conexão/i);
    expect(screen.queryByText(/Nenhuma publicação disponível/i)).not.toBeInTheDocument();
  });
});
