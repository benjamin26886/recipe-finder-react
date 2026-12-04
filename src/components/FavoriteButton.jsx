import { useFavorites } from '../context/FavoritesContext';

/**
 * FavoriteButton
 *
 * Heart button that toggles a recipe in and out of the user's favorites.
 *
 * Notice `event.preventDefault()` and `event.stopPropagation()`: when this
 * button sits inside a <RecipeCard> (which is wrapped in a <Link>), clicking
 * the heart should only toggle the favorite — not also navigate to the recipe
 * detail page.
 *
 * @param {{ meal: object, showLabel?: boolean }} props
 */
export default function FavoriteButton({ meal, showLabel = false }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(meal.idMeal);

  function handleClick(event) {
    event.preventDefault();
    event.stopPropagation();
    toggleFavorite(meal);
  }

  return (
    <button
      type="button"
      className={`favorite-btn ${saved ? 'is-favorite' : ''} ${showLabel ? 'with-label' : ''}`}
      onClick={handleClick}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${meal.strMeal} from favorites` : `Save ${meal.strMeal} to favorites`}
      title={saved ? 'Remove from favorites' : 'Save to favorites'}
    >
      <span aria-hidden="true">{saved ? '❤️' : '🤍'}</span>
      {showLabel && <span>{saved ? 'Saved in Favorites' : 'Save to Favorites'}</span>}
    </button>
  );
}
