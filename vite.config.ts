import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Fixed at build time so the pre-rendered footer and the hydrated page always agree on the year.
  define: { __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()) },
  // The manifest lets scripts/prerender.mjs link each lazy route's CSS into its pre-rendered page.
  build: { manifest: true },
});
