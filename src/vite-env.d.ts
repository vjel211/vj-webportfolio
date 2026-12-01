/// <reference types="vite/client" />

declare module 'react-dom/server.browser' {
  export * from 'react-dom/server';
}

/** Year of the production build, injected by Vite (see vite.config.ts). */
declare const __BUILD_YEAR__: number;
