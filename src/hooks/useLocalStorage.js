import { useEffect, useState } from 'react';

/**
 * useLocalStorage
 *
 * Works just like `useState`, but the value is also saved in the browser's
 * localStorage, so it survives page refreshes and closing the tab.
 *
 * localStorage can only store strings, so values are converted with
 * JSON.stringify / JSON.parse.
 *
 * @template T
 * @param {string} key - The localStorage key to read from / write to.
 * @param {T} initialValue - Used when nothing is saved yet (or saved data is broken).
 * @returns {[T, Function]} The same `[value, setValue]` pair that useState returns.
 *
 * @example
 * const [favorites, setFavorites] = useLocalStorage('favorites', []);
 */
export function useLocalStorage(key, initialValue) {
  // Passing a function to useState ("lazy initialisation") means we only
  // read localStorage once on the first render, not on every re-render.
  const [value, setValue] = useState(() => {
    try {
      const saved = window.localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch (error) {
      // Corrupted JSON or storage blocked (e.g. some private modes).
      console.warn(`Could not read "${key}" from localStorage:`, error);
      return initialValue;
    }
  });

  // Whenever the value (or key) changes, write it back to localStorage.
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`Could not save "${key}" to localStorage:`, error);
    }
  }, [key, value]);

  return [value, setValue];
}
