import { useCallback, useEffect, useState } from 'react';

import { normalizeApiError } from '../services/api';
import { ApiError } from '../services/errors';
import { getGithubIssue } from '../services/github';
import type { GitHubIssue } from '../types/github';

interface IssueState {
  data: GitHubIssue | null;
  loading: boolean;
  error: ApiError | null;
}

/**
 * Busca uma issue individual. A rota pode ser acessada diretamente, pois os
 * dados nunca dependem de uma listagem prévia.
 */
export function useGithubIssue(number: number | null) {
  const [state, setState] = useState<IssueState>({
    data: null,
    loading: number !== null,
    error: null,
  });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (number === null) {
      setState({
        data: null,
        loading: false,
        error: new ApiError('not-found', 'Publicação inválida.'),
      });
      return;
    }

    const controller = new AbortController();
    let active = true;

    setState((previous) => ({ ...previous, loading: true, error: null }));

    getGithubIssue(number, controller.signal)
      .then((data) => {
        if (!active) return;
        setState({ data, loading: false, error: null });
      })
      .catch((error: unknown) => {
        const normalized = normalizeApiError(error);
        if (!active || normalized.kind === 'cancelled') return;
        setState({ data: null, loading: false, error: normalized });
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [number, attempt]);

  const retry = useCallback(() => setAttempt((current) => current + 1), []);

  return { ...state, retry };
}
