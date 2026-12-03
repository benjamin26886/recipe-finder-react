import { createContext, useContext, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

/**
 * FavoritesContext
 *
 * React Context lets any component read and update the favorites list
 * without passing props down through every level ("prop drilling").
 * The list itself is stored with useLocalStorage so it persists between visits.
 */
const FavoritesContext = createContext(null);

/**
 * FavoritesProvider
 *
 * Wrap the app in this component (see main.jsx) so every child can call
 * `useFavorites()`.
 *
 * @param {{ children: React.ReactNode }} props
 */
export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage('recipe-finder:favorites', []);

  // useMemo keeps the same context object between renders unless `favorites`
  // changes, so components using the context don't re-render for no reason.
  const value = useMemo(() => {
    const isFavorite = (id) => favorites.some((meal) => meal.idMeal === id);

    const addFavorite = (meal) => {
      // Only save the fields needed to show a card - keeps localStorage small.
      const { idMeal, strMeal, strMealThumb, strCategory, strArea } = meal;
      // Using the "updater function" form guarantees we work with the latest state.
      setFavorites((prev) =>
        prev.some((m) => m.idMeal === idMeal)
          ? prev
          : [...prev, { idMeal, strMeal, strMealThumb, strCategory, strArea }],
      );
    };

    const removeFavorite = (id) => {
      setFavorites((prev) => prev.filter((meal) => meal.idMeal !== id));
    };

    const toggleFavorite = (meal) => {
      if (isFavorite(meal.idMeal)) {
        removeFavorite(meal.idMeal);
      } else {
        addFavorite(meal);
      }
    };

    return { favorites, isFavorite, addFavorite, removeFavorite, toggleFavorite };
  }, [favorites, setFavorites]);

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

/**
 * useFavorites
 *
 * Convenience hook for reading the favorites context.
 * Throws a helpful error if used outside <FavoritesProvider>, which makes
 * that common mistake easy to spot.
 *
 * @returns {{
 *   favorites: object[],
 *   isFavorite: (id: string) => boolean,
 *   addFavorite: (meal: object) => void,
 *   removeFavorite: (id: string) => void,
 *   toggleFavorite: (meal: object) => void
 * }}
 */
export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used inside a <FavoritesProvider>.');
  }
  return context;
}
