# 🍲 Recipe Finder (React + Vite)

A clean, responsive recipe discovery web application built with **React 18**, **React Router v6**, and **Vite**, powered by the free [TheMealDB API](https://www.themealdb.com/api.php).

Search hundreds of meals from around the world, browse by category, view full ingredient lists with measurements and step-by-step cooking instructions, jump to a random dish with **Surprise me**, and save your favorite recipes to `localStorage`.

---

## ✨ Features

- **Debounced Live Search** — Search recipes by name without firing an API request on every keystroke (`useDebounce` custom hook) and keep the query synced with the URL (`?q=...`).
- **Browse by Category** — Explore all meal categories (Seafood, Vegetarian, Dessert, Pasta, etc.) and filter dishes within a category.
- **Detailed Recipe View** — Full ingredient breakdown with thumbnail icons and measurements, numbered preparation steps, cuisine/category badges, and direct links to YouTube video tutorials.
- **Persistent Favorites** — Save or remove favorite recipes from any card or detail page. Favorites persist across browser sessions via `localStorage` and React Context.
- **"🎲 Surprise me" Button** — Fetches a random recipe from TheMealDB and navigates straight to its page.
- **Graceful Loading, Error & Empty States** — Dedicated spinner, error alerts, and helpful empty-state prompts on every view.

---

## 🛠️ Tech Stack

- **React 18** (Functional components & Hooks)
- **React Router DOM v6** (`HashRouter`, `Routes`, `Route`, `NavLink`, `useParams`, `useSearchParams`, `useNavigate`)
- **Vite 5** (Fast dev server & optimized production bundling)
- **TheMealDB REST API** (Free JSON recipe API — no API key setup required)
- **Modern CSS3** (Custom properties, CSS Grid, Flexbox, responsive design)
- **GitHub Actions** (Automated deployment workflow for GitHub Pages)

---

## 🚀 Getting Started Locally

### Prerequisites

- **Node.js** v18+ and **npm** installed on your machine.

### Installation & Development

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/recipe-finder-react.git
cd recipe-finder-react

# 2. Install dependencies
npm install

# 3. Start the Vite development server
npm run dev
```

Open the local URL printed in your terminal (typically `http://localhost:5173/recipe-finder-react/`).

### Production Build

```bash
# Build static files into dist/
npm run build

# Preview the production build locally
npm run preview
```

---

## 📁 Project Structure

```text
recipe-finder-react/
├── .github/workflows/
│   └── deploy.yml              # GitHub Pages CI/CD workflow
├── public/
│   └── favicon.svg             # App icon
├── src/
│   ├── api/
│   │   └── mealApi.js          # All fetch calls & data normalisers for TheMealDB
│   ├── components/
│   │   ├── FavoriteButton.jsx  # Heart toggle button consuming FavoritesContext
│   │   ├── Footer.jsx          # Site footer with API attribution
│   │   ├── Navbar.jsx          # Sticky top nav, badge counter & "Surprise me"
│   │   ├── RecipeCard.jsx      # Recipe preview card used in grids
│   │   ├── ScrollToTop.jsx     # Scrolls window to top on route changes
│   │   ├── SearchBar.jsx       # Controlled search input with clear button
│   │   └── StatusMessage.jsx   # Loading spinner, error alert & empty state UI
│   ├── context/
│   │   └── FavoritesContext.jsx# Global state for saved recipes
│   ├── hooks/
│   │   ├── useDebounce.js      # Delays fast-changing values (search input)
│   │   ├── useFetch.js         # Generic data-fetching hook with AbortController
│   │   └── useLocalStorage.js  # Syncs React state with window.localStorage
│   ├── pages/
│   │   ├── CategoriesPage.jsx  # Grid of all meal categories
│   │   ├── CategoryPage.jsx    # Recipes inside a single category (:categoryName)
│   │   ├── FavoritesPage.jsx   # Saved recipes list
│   │   ├── HomePage.jsx        # Hero search + category strip + results grid
│   │   ├── NotFoundPage.jsx    # 404 fallback route
│   │   └── RecipeDetailPage.jsx# Full recipe view (:id)
│   ├── App.jsx                 # Root layout & <Routes> definition
│   ├── index.css               # Global styles & responsive layout
│   └── main.jsx                # React entry point with HashRouter & Provider
├── index.html
├── package.json
└── vite.config.js
```

---

## 🧠 React Concepts Demonstrated

1. **Custom Hooks (`useDebounce`, `useLocalStorage`, `useFetch`)** — Extracting reusable stateful logic out of UI components so pages stay declarative and easy to read.
2. **Request Cancellation & Race-Condition Prevention** — `useFetch` uses the browser's `AbortController` inside `useEffect` cleanup so slow, outdated responses never overwrite newer search results.
3. **Context API + `useMemo` (`FavoritesContext`)** — Sharing the favorites list and helper actions (`toggleFavorite`, `isFavorite`) across deeply nested cards and the navbar badge without prop drilling.
4. **Controlled Components (`SearchBar`)** — Keeping input state in React and syncing it with URL search parameters (`useSearchParams`) so bookmarking and the browser Back button work naturally.
5. **Client-Side Routing (`react-router-dom`)** — Dynamic route parameters (`/category/:categoryName`, `/recipe/:id`), active navigation links (`NavLink`), programmatic navigation (`useNavigate`), and a catch-all 404 route.

---

## 🌐 Deploying to GitHub Pages

This project is pre-configured for **GitHub Pages**:

1. `vite.config.js` sets `base: '/recipe-finder-react/'` (update this if your repository has a different name).
2. `src/main.jsx` uses `<HashRouter>` so refreshing any route works seamlessly on static hosts.
3. `.github/workflows/deploy.yml` builds and deploys the `dist/` folder automatically on every push to `main`.

To enable it on GitHub:
- Go to **Settings → Pages** in your repository.
- Under **Build and deployment → Source**, select **GitHub Actions**.
- Push to `main` and your live site will be published at `https://<your-username>.github.io/recipe-finder-react/`.

---

## 📚 What I Learned

- How to normalize awkward third-party API shapes (such as TheMealDB's `strIngredient1`…`strIngredient20` fields) in a dedicated API layer before data reaches React components.
- Why pairing `useEffect` data fetching with `useCallback` and `AbortController` prevents both infinite render loops and network race conditions.
- How `useState` lazy initialization (`useState(() => ...)`) avoids reading `localStorage` on every render.

---

## 🔮 Future Improvements

- Filter recipes by cuisine area (Italian, Mexican, Japanese, etc.) and main ingredient.
- Add a printable recipe view and a serving-size multiplier.
- Let users add personal cooking notes to their saved favorite recipes.

---

## 📄 License

Released under the [MIT License](./LICENSE).
