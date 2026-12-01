import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // The manifest lets scripts/prerender.mjs link each lazy route's CSS into its pre-rendered page.
  build: { manifest: true },
})
