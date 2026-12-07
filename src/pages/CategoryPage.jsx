import { useCallback, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getMealsByCategory } from '../api/mealApi';
import RecipeCard from '../components/RecipeCard';
import SearchBar from '../components/SearchBar';
import StatusMessage from '../components/StatusMessage';
import { useFetch } from '../hooks/useFetch';

/**
 * CategoryPage
 *
 * Shows all recipes inside a single category (e.g. `/category/Seafood`).
 * Reads `:categoryName` from the URL with React Router's `useParams()` hook,
 * and also lets the user filter the category's recipes client-side.
 */
export default function CategoryPage() {
  const { categoryName } = useParams();
  const [filterText, setFilterText] = useState('');

  const fetchCategoryMeals = useCallback(
    (signal) => getMealsByCategory(categoryName, signal),
    [categoryName],
  );
  const { data: meals, loading, error } = useFetch(fetchCategoryMeals);

  // Filter endpoint items don't include `strCategory`, so we attach it here
  // so <FavoriteButton> can save the category name alongside the recipe.
  const mealsWithCategory = (meals ?? []).map((meal) => ({
    ...meal,
    strCategory: categoryName,
  }));

  const filteredMeals = mealsWithCategory.filter((meal) =>
    meal.strMeal.toLowerCase().includes(filterText.trim().toLowerCase()),
  );

  return (
    <div className="page category-page">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/categories" className="breadcrumb-link">
          ← All Categories
        </Link>
      </nav>

      <header className="page-header">
        <h1 className="page-title">{categoryName} Recipes</h1>
        {meals && meals.length > 0 && (
          <p className="page-subtitle">
            Showing {filteredMeals.length} of {meals.length} recipes in{' '}
            <strong>{categoryName}</strong>
          </p>
        )}
      </header>

      {meals && meals.length > 6 && (
        <div className="category-filter">
          <SearchBar
            value={filterText}
            onChange={setFilterText}
            placeholder={`Filter ${categoryName} recipes...`}
          />
        </div>
      )}

      {loading && (
        <StatusMessage
          type="loading"
          message={`Loading ${categoryName} recipes...`}
        />
      )}

      {!loading && error && (
        <StatusMessage
          type="error"
          title="Couldn't load this category"
          message={error}
        />
      )}

      {!loading && !error && meals && meals.length === 0 && (
        <StatusMessage
          type="empty"
          title={`No recipes found in "${categoryName}"`}
          message="This category didn't return any recipes."
        >
          <Link to="/categories" className="btn btn-primary">
            Browse all categories
          </Link>
        </StatusMessage>
      )}

      {!loading && !error && meals && meals.length > 0 && filteredMeals.length === 0 && (
        <StatusMessage
          type="empty"
          title={`No ${categoryName} recipes match "${filterText}"`}
          message="Try clearing the filter to see every dish in this category."
        >
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setFilterText('')}
          >
            Clear filter
          </button>
        </StatusMessage>
      )}

      {!loading && !error && filteredMeals.length > 0 && (
        <div className="recipe-grid">
          {filteredMeals.map((meal) => (
            <RecipeCard key={meal.idMeal} meal={meal} />
          ))}
        </div>
      )}
    </div>
  );
}
