import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves this project from https://<user>.github.io/recipe-finder-react/
  // so every built asset URL must start with the repository name.
  base: '/recipe-finder-react/',
});
