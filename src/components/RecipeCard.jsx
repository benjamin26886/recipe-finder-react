import { Link } from 'react-router-dom';
import FavoriteButton from './FavoriteButton';

/**
 * RecipeCard
 *
 * Displays a single recipe preview in a grid (thumbnail, title, optional
 * category/cuisine tags, and a favorite button). Clicking anywhere on the
 * card navigates to `/recipe/:id`.
 *
 * @param {{ meal: object }} props
 */
export default function RecipeCard({ meal }) {
  const { idMeal, strMeal, strMealThumb, strCategory, strArea } = meal;

  return (
    <article className="recipe-card">
      <Link to={`/recipe/${idMeal}`} className="recipe-card-link">
        <div className="recipe-card-image-wrapper">
          <img
            src={strMealThumb}
            alt={strMeal}
            className="recipe-card-image"
            loading="lazy"
          />
          <FavoriteButton meal={meal} />
        </div>

        <div className="recipe-card-body">
          {(strCategory || strArea) && (
            <div className="recipe-card-tags">
              {strCategory && <span className="tag tag-category">{strCategory}</span>}
              {strArea && <span className="tag tag-area">{strArea}</span>}
            </div>
          )}
          <h3 className="recipe-card-title">{strMeal}</h3>
        </div>
      </Link>
    </article>
  );
}
