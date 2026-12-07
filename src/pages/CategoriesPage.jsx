import { useCallback } from 'react';
import { Link } from 'react-router-dom';
import { getCategories } from '../api/mealApi';
import StatusMessage from '../components/StatusMessage';
import { useFetch } from '../hooks/useFetch';

/**
 * CategoriesPage
 *
 * Fetches and displays every meal category from TheMealDB (Beef, Seafood,
 * Vegetarian, Dessert, etc.) with its thumbnail and a short description.
 * Clicking a category card navigates to `/category/:categoryName`.
 */
export default function CategoriesPage() {
  const fetchCategories = useCallback((signal) => getCategories(signal), []);
  const { data: categories, loading, error } = useFetch(fetchCategories);

  return (
    <div className="page categories-page">
      <header className="page-header">
        <h1 className="page-title">Recipe Categories</h1>
        <p className="page-subtitle">
          Pick a category below to explore every dish in that collection.
        </p>
      </header>

      {loading && (
        <StatusMessage type="loading" message="Loading recipe categories..." />
      )}

      {!loading && error && (
        <StatusMessage
          type="error"
          title="Couldn't load categories"
          message={error}
        />
      )}

      {!loading && !error && categories && (
        <div className="category-grid">
          {categories.map((cat) => (
            <Link
              key={cat.idCategory}
              to={`/category/${encodeURIComponent(cat.strCategory)}`}
              className="category-card"
            >
              <div className="category-card-img-wrap">
                <img
                  src={cat.strCategoryThumb}
                  alt={cat.strCategory}
                  className="category-card-img"
                  loading="lazy"
                />
              </div>
              <div className="category-card-body">
                <h2 className="category-card-title">{cat.strCategory}</h2>
                <p className="category-card-desc">
                  {cat.strCategoryDescription}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
