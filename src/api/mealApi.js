/**
 * mealApi.js
 *
 * All communication with TheMealDB lives in this one file. Keeping API calls
 * out of components means:
 *  - components stay focused on displaying data, and
 *  - if the API ever changes, there is only one place to update.
 *
 * TheMealDB is free and the test key "1" needs no sign-up.
 * Docs: https://www.themealdb.com/api.php
 */

const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

/**
 * Small helper that fetches a URL and returns the parsed JSON.
 * `fetch` only rejects on network failure, so we check `response.ok`
 * ourselves to also treat HTTP errors (404, 500...) as failures.
 *
 * @param {string} path - Endpoint path, e.g. "/search.php?s=pasta"
 * @param {AbortSignal} [signal] - Lets the caller cancel the request.
 * @returns {Promise<any>}
 */
async function fetchJson(path, signal) {
  const response = await fetch(`${BASE_URL}${path}`, { signal });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
}

/**
 * Search meals by name. TheMealDB returns `{ meals: null }` when nothing
 * matches, so we normalise that to an empty array to keep components simple.
 *
 * @param {string} query
 * @param {AbortSignal} [signal]
 * @returns {Promise<object[]>}
 */
export async function searchMealsByName(query, signal) {
  const data = await fetchJson(`/search.php?s=${encodeURIComponent(query)}`, signal);
  return data.meals ?? [];
}

/**
 * Get the full details of a single meal.
 *
 * @param {string} id - The meal's `idMeal`.
 * @param {AbortSignal} [signal]
 * @returns {Promise<object|null>} The meal, or null if the id doesn't exist.
 */
export async function getMealById(id, signal) {
  const data = await fetchJson(`/lookup.php?i=${encodeURIComponent(id)}`, signal);
  return data.meals?.[0] ?? null;
}

/**
 * Get one random meal (used by the "Surprise me" button).
 *
 * @param {AbortSignal} [signal]
 * @returns {Promise<object|null>}
 */
export async function getRandomMeal(signal) {
  const data = await fetchJson('/random.php', signal);
  return data.meals?.[0] ?? null;
}

/**
 * Get every meal category with its thumbnail and description.
 *
 * @param {AbortSignal} [signal]
 * @returns {Promise<object[]>}
 */
export async function getCategories(signal) {
  const data = await fetchJson('/categories.php', signal);
  return data.categories ?? [];
}

/**
 * Get all meals in a category. Note: this endpoint only returns
 * `idMeal`, `strMeal` and `strMealThumb` - not the full recipe.
 *
 * @param {string} category - e.g. "Seafood"
 * @param {AbortSignal} [signal]
 * @returns {Promise<object[]>}
 */
export async function getMealsByCategory(category, signal) {
  const data = await fetchJson(`/filter.php?c=${encodeURIComponent(category)}`, signal);
  return data.meals ?? [];
}

/**
 * TheMealDB stores ingredients in 20 separate fields
 * (strIngredient1...strIngredient20, strMeasure1...strMeasure20) instead of
 * an array. This turns them into a clean list and skips the empty slots.
 *
 * @param {object} meal - A full meal object from lookup/search/random.
 * @returns {{ ingredient: string, measure: string }[]}
 */
export function getIngredients(meal) {
  const ingredients = [];

  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`]?.trim();
    const measure = meal[`strMeasure${i}`]?.trim() ?? '';

    // Unused slots are "" or null, so only keep real ingredients.
    if (ingredient) {
      ingredients.push({ ingredient, measure });
    }
  }

  return ingredients;
}

/**
 * Build the URL of an ingredient's small thumbnail image.
 *
 * @param {string} ingredient
 * @returns {string}
 */
export function getIngredientImage(ingredient) {
  return `https://www.themealdb.com/images/ingredients/${encodeURIComponent(ingredient)}-Small.png`;
}
