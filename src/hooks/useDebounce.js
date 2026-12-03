import { useEffect, useState } from 'react';

/**
 * useDebounce
 *
 * Returns a copy of `value` that only updates after `value` has stopped
 * changing for `delay` milliseconds.
 *
 * WHY: without debouncing, typing "pasta" would fire 5 API requests
 * (p, pa, pas, past, pasta). With it, we wait until the user pauses typing
 * and send just one.
 *
 * @template T
 * @param {T} value - The fast-changing value (e.g. the search input text).
 * @param {number} [delay=500] - How long to wait, in milliseconds.
 * @returns {T} The "settled" value.
 *
 * @example
 * const debouncedQuery = useDebounce(query, 500);
 */
export function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Schedule the update for later...
    const timerId = setTimeout(() => setDebouncedValue(value), delay);

    // ...but if `value` changes again before the timer fires, React runs this
    // cleanup first, cancelling the old timer. Only the last change "wins".
    return () => clearTimeout(timerId);
  }, [value, delay]);

  return debouncedValue;
}
