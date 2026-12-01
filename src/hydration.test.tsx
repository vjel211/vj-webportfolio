import fs from 'node:fs';
import path from 'node:path';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { act } from 'react';
import { hydrateRoot, type Root } from 'react-dom/client';
import App from './App';

// Hydrates the real pre-rendered pages in dist/ exactly as the browser does, and fails on any
// server/client mismatch (for example a value computed differently at build time and in the browser).
// `npm run check` builds before testing; when dist/ is missing (plain `npm test`), this suite is skipped.
const dist = path.resolve(__dirname, '../dist');
const pages = [
  ['/', 'index.html'],
  ['/resume', 'resume.html'],
  ['/cv', 'cv.html'],
  ['/missing', '404.html'],
] as const;
const built = fs.existsSync(path.join(dist, 'index.html'));

// This suite drives React directly (no Testing Library render), so opt in to act() support explicitly.
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

describe.skipIf(!built)('Hydration of pre-rendered pages', () => {
  let root: Root | undefined;
  // Load the lazy route chunks first, as a warm browser cache would, so hydration timing is deterministic.
  beforeAll(async () => {
    await Promise.all([import('./components/Resume'), import('./components/CV')]);
  });
  afterEach(() => {
    act(() => root?.unmount());
    root = undefined;
    document.body.innerHTML = '';
  });

  it.each(pages)('hydrates %s (dist/%s) without mismatches', async (url, file) => {
    const page = new DOMParser().parseFromString(fs.readFileSync(path.join(dist, file), 'utf8'), 'text/html');
    const prerendered = page.getElementById('root');
    expect(prerendered?.childElementCount).toBeGreaterThan(0);
    document.body.appendChild(document.adoptNode(prerendered!));
    window.history.pushState({}, '', url);

    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
    const recoverable: unknown[] = [];
    await act(async () => {
      root = hydrateRoot(document.getElementById('root')!, <App />, {
        onRecoverableError: error => recoverable.push(error),
      });
    });
    // Lazy routes (resume, CV) finish hydrating once their chunk resolves.
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 50));
    });

    expect(recoverable).toEqual([]);
    expect(consoleError).not.toHaveBeenCalled();
    consoleError.mockRestore();
  });
});
