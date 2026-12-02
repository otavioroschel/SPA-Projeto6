import { useCallback, useEffect, useState } from 'react';

import { normalizeApiError } from '../services/api';
import type { ApiError } from '../services/errors';
import { getGithubProfile } from '../services/github';
import type { GitHubUser } from '../types/github';

interface ProfileState {
  data: GitHubUser | null;
  loading: boolean;
  error: ApiError | null;
}

export function useGithubProfile() {
  const [state, setState] = useState<ProfileState>({
    data: null,
    loading: true,
    error: null,
  });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    setState((previous) => ({ ...previous, loading: true, error: null }));

    getGithubProfile(controller.signal)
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
  }, [attempt]);

  const retry = useCallback(() => setAttempt((current) => current + 1), []);

  return { ...state, retry };
}
