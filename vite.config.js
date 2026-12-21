import { defineConfig } from 'vite';

// Quellcode liegt in game/, gebaut wird direkt ins Repo-Wurzelverzeichnis,
// damit GitHub Pages die fertige index.html + assets/ ausliefert.
export default defineConfig({
  root: 'game',
  base: './',
  publicDir: 'public',
  build: {
    outDir: '..',
    emptyOutDir: false,
    assetsDir: 'assets',
    chunkSizeWarningLimit: 2000,
  },
  server: { host: true },
});
