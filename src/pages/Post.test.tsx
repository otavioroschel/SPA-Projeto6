import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ApiError } from '../services/errors';
import { getGithubIssue } from '../services/github';
import type * as GithubService from '../services/github';
import { makeIssue } from '../test/fixtures';
import Post from './Post';

vi.mock('../services/github', async (importOriginal) => {
  const actual = await importOriginal<typeof GithubService>();
  return {
    ...actual,
    getGithubIssue: vi.fn(),
  };
});

const issueMock = vi.mocked(getGithubIssue);

function renderPost(path = '/post/123') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/post/:number" element={<Post />} />
        <Route path="/" element={<p>Home de teste</p>} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('Post — detalhe e Markdown', () => {
  beforeEach(() => {
    issueMock.mockResolvedValue(
      makeIssue(123, {
        title: 'Detalhe de teste',
        body: '## Seção do post\n\nTexto com **negrito** e [link externo](https://example.com).',
      }),
    );
  });

  it('consulta a issue individual e renderiza o Markdown', async () => {
    renderPost();

    expect(await screen.findByRole('heading', { name: 'Detalhe de teste' })).toBeInTheDocument();
    expect(issueMock).toHaveBeenCalledWith(123, expect.anything());

    expect(screen.getByRole('heading', { name: 'Seção do post' })).toBeInTheDocument();
    expect(screen.getByText('negrito').tagName).toBe('STRONG');

    const externalLink = screen.getByRole('link', { name: /link externo/i });
    expect(externalLink).toHaveAttribute('href', 'https://example.com');
    expect(externalLink).toHaveAttribute('target', '_blank');
    expect(externalLink).toHaveAttribute('rel', 'noreferrer noopener');

    expect(screen.getByRole('link', { name: /Ver no GitHub/i })).toHaveAttribute(
      'href',
      'https://github.com/test-user/test-repo/issues/123',
    );
  });

  it('trata 404 como publicação não encontrada', async () => {
    issueMock.mockRejectedValueOnce(new ApiError('not-found', 'não encontrada'));

    renderPost('/post/999');

    expect(
      await screen.findByRole('heading', { name: 'Publicação não encontrada' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Voltar para a home' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Tentar novamente' })).not.toBeInTheDocument();
  });

  it('trata número de rota inválido sem consultar a API', async () => {
    renderPost('/post/abc');

    expect(
      await screen.findByRole('heading', { name: 'Publicação não encontrada' }),
    ).toBeInTheDocument();
    expect(issueMock).not.toHaveBeenCalled();
  });
});
