import { useEffect, useState } from 'react';

/**
 * useFetch
 *
 * A reusable hook that runs an async function and tracks the three states
 * every network request has: loading, success (data) and error.
 * Pages use it so they don't each repeat the same useState/useEffect code.
 *
 * IMPORTANT: wrap `fetchFn` in `useCallback` in the calling component.
 * The effect re-runs whenever `fetchFn` changes, and without useCallback a
 * brand-new function would be created on every render -> infinite requests.
 *
 * Pass `null` as `fetchFn` to skip fetching (e.g. when the search box is empty).
 *
 * @template T
 * @param {((signal: AbortSignal) => Promise<T>) | null} fetchFn
 * @returns {{ data: T | null, loading: boolean, error: string | null }}
 *
 * @example
 * const fetchMeal = useCallback((signal) => getMealById(id, signal), [id]);
 * const { data: meal, loading, error } = useFetch(fetchMeal);
 */
export function useFetch(fetchFn) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(fetchFn));
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!fetchFn) {
      setData(null);
      setLoading(false);
      setError(null);
      return;
    }

    // AbortController lets us cancel the request if the component unmounts
    // or a newer request starts. This prevents an old, slow response from
    // overwriting newer results (a "race condition").
    const controller = new AbortController();

    setLoading(true);
    setError(null);

    fetchFn(controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) setData(result);
      })
      .catch((err) => {
        // Aborting is intentional, so it is not shown as an error.
        if (err.name !== 'AbortError') {
          setError(err.message || 'Something went wrong. Please try again.');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    // Cleanup: runs before the next effect and when the component unmounts.
    return () => controller.abort();
  }, [fetchFn]);

  return { data, loading, error };
}
