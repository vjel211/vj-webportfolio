import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  // Fixed at build time so the pre-rendered footer and the hydrated page always agree on the year.
  define: { __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()) },
  build: {
    // The manifest lets scripts/prerender.mjs link each lazy route's CSS into its pre-rendered page.
    manifest: true,
    // The SSR bundle (dist-ssr) is only used at build time to pre-render pages; it needs no public/ files.
    copyPublicDir: !isSsrBuild,
  },
}));
