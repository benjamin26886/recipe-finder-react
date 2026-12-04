import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { getRandomMeal } from '../api/mealApi';
import { useFavorites } from '../context/FavoritesContext';

/**
 * Navbar
 *
 * Top navigation bar shown on every page.
 * - Uses <NavLink> so the active page link automatically receives an "active"
 *   class for styling.
 * - Reads `favorites.length` from FavoritesContext to show a live badge count.
 * - Includes a "Surprise me" button that fetches a random recipe and navigates
 *   straight to its detail page using `useNavigate()`.
 */
export default function Navbar() {
  const { favorites } = useFavorites();
  const navigate = useNavigate();
  const [loadingRandom, setLoadingRandom] = useState(false);

  async function handleSurpriseMe() {
    if (loadingRandom) return;
    setLoadingRandom(true);
    try {
      const meal = await getRandomMeal();
      if (meal?.idMeal) {
        navigate(`/recipe/${meal.idMeal}`);
      }
    } catch (error) {
      console.error('Could not fetch a random meal:', error);
    } finally {
      setLoadingRandom(false);
    }
  }

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="navbar-logo" aria-hidden="true">
            🍲
          </span>
          <span>Recipe Finder</span>
        </Link>

        <nav className="navbar-links" aria-label="Main navigation">
          {/* `end` on "/" ensures it only matches the exact home path */}
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Search
          </NavLink>

          <NavLink
            to="/categories"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Categories
          </NavLink>

          <NavLink
            to="/favorites"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Favorites
            {favorites.length > 0 && (
              <span className="nav-badge" aria-label={`${favorites.length} saved recipes`}>
                {favorites.length}
              </span>
            )}
          </NavLink>

          <button
            type="button"
            className="btn btn-surprise"
            onClick={handleSurpriseMe}
            disabled={loadingRandom}
          >
            {loadingRandom ? 'Picking...' : '🎲 Surprise me'}
          </button>
        </nav>
      </div>
    </header>
  );
}
