import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import axe from 'axe-core';
import AppRoutes from './AppRoutes';

// Automated WCAG checks for every page. jsdom has no layout engine, so colour contrast can't be measured
// here and is disabled; everything else (names, roles, landmarks, headings, lists, links) is checked.
describe('Accessibility', () => {
  it.each([
    ['/', 'Von Joefrey Orpia'],
    ['/resume', 'Von Joefrey Orpia'],
    ['/cv', 'Von Joefrey Orpia'],
    ['/missing', 'Page not found'],
  ])('%s has no axe violations', async (url, heading) => {
    const { container } = render(
      <MemoryRouter initialEntries={[url]}>
        <AppRoutes />
      </MemoryRouter>,
    );
    await screen.findByRole('heading', { level: 1, name: heading });

    const results = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
    const summary = results.violations.map(v => `${v.id}: ${v.help} (${v.nodes.length}×)`);
    expect(summary).toEqual([]);
  });
});
