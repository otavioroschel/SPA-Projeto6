import { useEffect, useState } from 'react';

/**
 * Atrasa a atualização de um valor. O valor inicial é retornado imediatamente,
 * evitando um carregamento artificial na primeira renderização.
 */
export function useDebounce<T>(value: T, delayMs: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => setDebouncedValue(value), delayMs);
    return () => window.clearTimeout(timeoutId);
  }, [value, delayMs]);

  return debouncedValue;
}
