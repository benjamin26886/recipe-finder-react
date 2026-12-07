import { Link } from 'react-router-dom';
import RecipeCard from '../components/RecipeCard';
import StatusMessage from '../components/StatusMessage';
import { useFavorites } from '../context/FavoritesContext';

/**
 * FavoritesPage
 *
 * Displays every recipe the user has saved with the heart button.
 * Because `FavoritesContext` stores the list via `useLocalStorage`, saved
 * recipes stay here even if you close the browser tab and come back later.
 */
export default function FavoritesPage() {
  const { favorites } = useFavorites();

  return (
    <div className="page favorites-page">
      <header className="page-header">
        <h1 className="page-title">Your Favorite Recipes</h1>
        <p className="page-subtitle">
          {favorites.length > 0
            ? `You have ${favorites.length} saved ${favorites.length === 1 ? 'recipe' : 'recipes'} stored in this browser.`
            : 'Click the heart icon on any recipe to save it here for quick access.'}
        </p>
      </header>

      {favorites.length === 0 ? (
        <StatusMessage
          type="empty"
          title="No favorite recipes yet"
          message="Explore recipes and tap the 🤍 button on dishes you want to cook later."
        >
          <Link to="/" className="btn btn-primary">
            Explore Recipes
          </Link>
        </StatusMessage>
      ) : (
        <div className="recipe-grid">
          {favorites.map((meal) => (
            <RecipeCard key={meal.idMeal} meal={meal} />
          ))}
        </div>
      )}
    </div>
  );
}
