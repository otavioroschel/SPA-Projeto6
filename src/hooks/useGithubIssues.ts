import { useCallback, useEffect, useState } from 'react';

import { normalizeApiError } from '../services/api';
import type { ApiError } from '../services/errors';
import { DEFAULT_PER_PAGE, searchGithubIssues } from '../services/github';
import type { GitHubIssue } from '../types/github';
import { useDebounce } from './useDebounce';

export const SEARCH_DEBOUNCE_MS = 500;

interface IssuesState {
  items: GitHubIssue[];
  totalCount: number;
  incompleteResults: boolean;
  loading: boolean;
  error: ApiError | null;
}

/**
 * Carrega e pesquisa issues no servidor. A página é reiniciada quando a busca
 * muda, requisições obsoletas são canceladas e apenas a última resposta atualiza
 * a interface.
 */
export function useGithubIssues(perPage: number = DEFAULT_PER_PAGE) {
  const [query, setQueryState] = useState('');
  const [page, setPage] = useState(1);
  const [attempt, setAttempt] = useState(0);

  const trimmedQuery = query.trim();
  const debouncedQuery = useDebounce(trimmedQuery, SEARCH_DEBOUNCE_MS);
  const isDebouncing = trimmedQuery !== debouncedQuery;

  const [state, setState] = useState<IssuesState>({
    items: [],
    totalCount: 0,
    incompleteResults: false,
    loading: true,
    error: null,
  });

  const setQuery = useCallback((value: string) => {
    setQueryState(value);
    setPage(1);
  }, []);

  useEffect(() => {
    // Enquanto o debounce não termina, mantém os resultados atuais.
    if (isDebouncing) return;

    const controller = new AbortController();
    let active = true;

    setState((previous) => ({ ...previous, loading: true, error: null }));

    searchGithubIssues({
      term: debouncedQuery,
      page,
      perPage,
      signal: controller.signal,
    })
      .then((result) => {
        if (!active) return;
        setState({
          items: result.items,
          totalCount: result.total_count,
          incompleteResults: result.incomplete_results,
          loading: false,
          error: null,
        });
      })
      .catch((error: unknown) => {
        const normalized = normalizeApiError(error);
        if (!active || normalized.kind === 'cancelled') return;
        setState((previous) => ({ ...previous, loading: false, error: normalized }));
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [debouncedQuery, isDebouncing, page, perPage, attempt]);

  const retry = useCallback(() => setAttempt((current) => current + 1), []);

  const totalPages = Math.min(100, Math.max(1, Math.ceil(state.totalCount / perPage)));

  return {
    ...state,
    query,
    debouncedQuery,
    page,
    perPage,
    totalPages,
    isDebouncing,
    setQuery,
    setPage,
    retry,
  };
}
