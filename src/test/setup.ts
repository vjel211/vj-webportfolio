import { afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
  // Some tests set a body style; reset it so no test depends on another's leftovers.
  if (typeof document !== 'undefined') document.body.removeAttribute('style');
});
// Browser shims; skipped for tests that run in the Node environment (pre-rendering).
if (typeof window !== 'undefined') {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  });
  window.scrollTo = vi.fn();
  Element.prototype.scrollIntoView = vi.fn();
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  // jsdom has no canvas; axe probes it for icon fonts. Returning null is what browsers do when a context is unavailable.
  HTMLCanvasElement.prototype.getContext = (() => null) as typeof HTMLCanvasElement.prototype.getContext;
  HTMLDialogElement.prototype.close = function () {
    this.open = false;
  };
}
