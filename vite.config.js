import { defineConfig } from 'vite';

export default defineConfig({
  base: './', // Use relative paths for local, absolute for GitHub Pages
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false
  }
});