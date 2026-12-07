import { useCallback } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  getIngredientImage,
  getIngredients,
  getMealById,
} from '../api/mealApi';
import FavoriteButton from '../components/FavoriteButton';
import StatusMessage from '../components/StatusMessage';
import { useFetch } from '../hooks/useFetch';

/**
 * RecipeDetailPage
 *
 * Displays the complete recipe for a given `:id` URL parameter:
 *  - High-resolution photo, category & cuisine links, and tags
 *  - Favorite toggle button with label
 *  - Clean ingredients list with thumbnail icons and measurements
 *  - Step-by-step instructions split into readable paragraphs
 *  - External links to the YouTube video tutorial and original recipe source
 */
export default function RecipeDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const fetchMeal = useCallback((signal) => getMealById(id, signal), [id]);
  const { data: meal, loading, error } = useFetch(fetchMeal);

  if (loading) {
    return <StatusMessage type="loading" message="Loading recipe details..." />;
  }

  if (error) {
    return (
      <StatusMessage
        type="error"
        title="Couldn't load this recipe"
        message={error}
      >
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => navigate(-1)}
        >
          ← Go Back
        </button>
      </StatusMessage>
    );
  }

  if (!meal) {
    return (
      <StatusMessage
        type="empty"
        title="Recipe not found"
        message={`We couldn't find a recipe with ID "${id}".`}
      >
        <Link to="/" className="btn btn-primary">
          Back to Search
        </Link>
      </StatusMessage>
    );
  }

  const ingredients = getIngredients(meal);

  // Split the instructions text on blank lines or newlines so it's easy to
  // follow step by step instead of reading one giant wall of text.
  const steps = (meal.strInstructions ?? '')
    .split(/\r?\n+/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0 && !/^step\s*\d+:?$/i.test(line));

  const tags = meal.strTags
    ? meal.strTags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
    : [];

  return (
    <article className="page recipe-detail">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <button
          type="button"
          className="breadcrumb-link"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>
      </nav>

      {/* Top hero card: image + title + metadata + actions */}
      <div className="detail-hero">
        <div className="detail-image-wrap">
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="detail-image"
          />
        </div>

        <div className="detail-summary">
          <div className="detail-badges">
            {meal.strCategory && (
              <Link
                to={`/category/${encodeURIComponent(meal.strCategory)}`}
                className="tag tag-category tag-clickable"
              >
                {meal.strCategory}
              </Link>
            )}
            {meal.strArea && <span className="tag tag-area">{meal.strArea}</span>}
          </div>

          <h1 className="detail-title">{meal.strMeal}</h1>

          {tags.length > 0 && (
            <div className="detail-tags" aria-label="Recipe tags">
              {tags.map((tag) => (
                <span key={tag} className="detail-tag">
                  #{tag}
                </span>
              ))}
            </div>
          )}

          <p className="detail-meta">
            <strong>{ingredients.length}</strong> ingredients ·{' '}
            <strong>{steps.length}</strong> preparation{' '}
            {steps.length === 1 ? 'step' : 'steps'}
          </p>

          <div className="detail-actions">
            <FavoriteButton meal={meal} showLabel />

            {meal.strYoutube && (
              <a
                href={meal.strYoutube}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-youtube"
              >
                ▶ Watch on YouTube
              </a>
            )}

            {meal.strSource && (
              <a
                href={meal.strSource}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Original Source ↗
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Two-column body: ingredients on the left, instructions on the right */}
      <div className="detail-content">
        <section className="detail-panel ingredients-panel">
          <h2 className="panel-title">
            Ingredients <span className="panel-count">({ingredients.length})</span>
          </h2>
          <ul className="ingredients-list">
            {ingredients.map(({ ingredient, measure }, index) => (
              <li key={`${ingredient}-${index}`} className="ingredient-item">
                <img
                  src={getIngredientImage(ingredient)}
                  alt=""
                  className="ingredient-thumb"
                  loading="lazy"
                />
                <span className="ingredient-name">{ingredient}</span>
                {measure && <span className="ingredient-measure">{measure}</span>}
              </li>
            ))}
          </ul>
        </section>

        <section className="detail-panel instructions-panel">
          <h2 className="panel-title">Instructions</h2>
          <ol className="instructions-list">
            {steps.map((step, index) => (
              <li key={index} className="instruction-step">
                <span className="step-number" aria-hidden="true">
                  {index + 1}
                </span>
                <p className="step-text">{step}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </article>
  );
}
