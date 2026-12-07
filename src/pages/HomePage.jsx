import { useCallback, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getCategories, searchMealsByName } from '../api/mealApi';
import RecipeCard from '../components/RecipeCard';
import SearchBar from '../components/SearchBar';
import StatusMessage from '../components/StatusMessage';
import { useDebounce } from '../hooks/useDebounce';
import { useFetch } from '../hooks/useFetch';

const POPULAR_SEARCHES = ['Pasta', 'Chicken', 'Curry', 'Tacos', 'Salad', 'Cake'];

/**
 * HomePage
 *
 * The landing page where users search for recipes by name or jump into a
 * category.
 *
 * Key React concepts shown here:
 *  - `useSearchParams` syncs the search box with `?q=...` in the URL so the
 *    browser Back button restores your previous search.
 *  - `useDebounce` waits 400 ms after the user stops typing before calling the
 *    API, avoiding a request on every keystroke.
 *  - `useCallback` + `useFetch` handle loading, error, and cancellation cleanly.
 */
export default function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const [query, setQuery] = useState(initialQuery);

  // Wait 400ms after the user stops typing before firing a network request.
  const debouncedQuery = useDebounce(query.trim(), 400);

  function handleQueryChange(newValue) {
    setQuery(newValue);
    const trimmed = newValue.trim();
    if (trimmed) {
      setSearchParams({ q: trimmed }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  }

  // Search results (defaulting to a welcoming "a" search when query is empty
  // would be noisy, so we fetch featured meals matching "chicken" or let
  // users browse categories below when the search box is empty).
  const fetchMeals = useCallback(
    (signal) => searchMealsByName(debouncedQuery, signal),
    [debouncedQuery],
  );
  const { data: meals, loading, error } = useFetch(fetchMeals);

  // Also load categories so an empty search box shows quick category cards.
  const fetchCategories = useCallback((signal) => getCategories(signal), []);
  const { data: categories } = useFetch(fetchCategories);

  return (
    <div className="page home-page">
      <section className="hero">
        <span className="hero-eyebrow">Cook something new tonight</span>
        <h1 className="hero-title">Find recipes you&apos;ll actually love making</h1>
        <p className="hero-subtitle">
          Search hundreds of free recipes from around the world, complete with
          ingredients, step-by-step instructions, and video guides.
        </p>

        <SearchBar value={query} onChange={handleQueryChange} />

        <div className="quick-chips" aria-label="Popular searches">
          <span className="quick-chips-label">Try:</span>
          {POPULAR_SEARCHES.map((term) => (
            <button
              key={term}
              type="button"
              className={`chip ${query.toLowerCase() === term.toLowerCase() ? 'chip-active' : ''}`}
              onClick={() => handleQueryChange(term)}
            >
              {term}
            </button>
          ))}
        </div>
      </section>

      {/* Quick category strip when the search box is empty */}
      {!debouncedQuery && categories && categories.length > 0 && (
        <section className="section">
          <div className="section-header">
            <h2 className="section-title">Browse by Category</h2>
            <Link to="/categories" className="section-link">
              View all {categories.length} categories →
            </Link>
          </div>

          <div className="category-pill-grid">
            {categories.slice(0, 8).map((cat) => (
              <Link
                key={cat.idCategory}
                to={`/category/${encodeURIComponent(cat.strCategory)}`}
                className="category-pill"
              >
                <img
                  src={cat.strCategoryThumb}
                  alt={cat.strCategory}
                  className="category-pill-img"
                  loading="lazy"
                />
                <span className="category-pill-name">{cat.strCategory}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Recipe results section */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">
            {debouncedQuery
              ? `Results for "${debouncedQuery}"`
              : 'Featured Recipes'}
          </h2>
          {meals && meals.length > 0 && (
            <span className="section-count">
              {meals.length} {meals.length === 1 ? 'recipe' : 'recipes'}
            </span>
          )}
        </div>

        {loading && <StatusMessage type="loading" />}

        {!loading && error && (
          <StatusMessage
            type="error"
            title="Couldn't load recipes"
            message={error}
          />
        )}

        {!loading && !error && meals && meals.length === 0 && (
          <StatusMessage
            type="empty"
            title={`No recipes found for "${debouncedQuery}"`}
            message="Try a shorter keyword like 'pasta', 'beef', or 'pie', or clear the search to browse featured dishes."
          >
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => handleQueryChange('')}
            >
              Reset search
            </button>
          </StatusMessage>
        )}

        {!loading && !error && meals && meals.length > 0 && (
          <div className="recipe-grid">
            {meals.map((meal) => (
              <RecipeCard key={meal.idMeal} meal={meal} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
