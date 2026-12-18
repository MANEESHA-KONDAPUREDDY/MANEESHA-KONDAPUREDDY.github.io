import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The site is served from the repo root by GitHub Pages (user site, legacy build).
// `npm run build` writes to dist/, then `npm run publish-site` copies it to the root.
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    outDir: 'dist',
    assetsDir: 'static',
    emptyOutDir: true,
  },
});
