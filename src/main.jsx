import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App';
import { FavoritesProvider } from './context/FavoritesContext';
import './index.css';

// HashRouter keeps the route after a "#" (e.g. /recipe-finder-react/#/favorites).
// GitHub Pages only serves static files, so with normal URLs a refresh on
// /favorites would return a 404. With the hash, the server always serves
// index.html and React Router handles the rest.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <FavoritesProvider>
        <App />
      </FavoritesProvider>
    </HashRouter>
  </React.StrictMode>,
);
