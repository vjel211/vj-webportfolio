import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import Navbar from './Navbar';
import CareerDocument from './CareerDocument';
import RouteEffects from './RouteEffects';
import { achievements, certifications, experiences, navLinks } from '../constants';

const renderNav = () =>
  render(
    <MemoryRouter initialEntries={['/cv']}>
      <Navbar />
    </MemoryRouter>,
  );
describe('Navigation regressions', () => {
  it('uses homepage hash destinations from the CV route', () => {
    renderNav();
    const navigation = screen.getByRole('navigation', { name: 'Main navigation' });
    navLinks.forEach(({ link }) => expect(navigation.querySelector(`a[href="/#${link}"]`)).not.toBeNull());
  });
  it('announces menu state, locks scrolling and restores the prior body style', async () => {
    document.body.style.overflow = 'auto';
    renderNav();
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: 'Open navigation' }));
    expect(screen.getByRole('dialog').getAttribute('aria-labelledby')).toBe('navigation-title');
    expect(screen.getByRole('button', { name: 'Open navigation' }).getAttribute('aria-expanded')).toBe('true');
    expect(document.body.style.overflow).toBe('hidden');
    await user.click(screen.getByRole('button', { name: 'Close navigation' }));
    expect(document.body.style.overflow).toBe('auto');
  });
  it('closes when the native dialog emits Escape/cancel', async () => {
    renderNav();
    await userEvent.click(screen.getByRole('button', { name: 'Open navigation' }));
    fireEvent(screen.getByRole('dialog'), new Event('cancel'));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.body.style.overflow).not.toBe('hidden');
  });
  it('releases scroll lock when resized to desktop', async () => {
    let resize: (() => void) | undefined;
    const media = {
      matches: false,
      media: '(min-width: 1280px)',
      onchange: null,
      dispatchEvent: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn((_event: string, callback: () => void) => {
        resize = callback;
      }),
      removeEventListener: vi.fn(),
    };
    vi.mocked(window.matchMedia).mockReturnValueOnce(media);
    renderNav();
    await userEvent.click(screen.getByRole('button', { name: 'Open navigation' }));
    media.matches = true;
    fireEvent(window, new Event('resize'));
    expect(resize).toBeDefined();
    resize!();
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(document.body.style.overflow).not.toBe('hidden');
  });
  it('restores body scrolling when navigation unmounts', async () => {
    const view = renderNav();
    await userEvent.click(screen.getByRole('button', { name: 'Open navigation' }));
    view.unmount();
    expect(document.body.style.overflow).not.toBe('hidden');
  });
});
describe('Career documents', () => {
  it('retains credential levels and award context in the resume', () => {
    render(
      <MemoryRouter>
        <CareerDocument variant="resume" />
      </MemoryRouter>,
    );
    certifications.forEach(item =>
      expect(screen.getByText(`${item.name} — ${item.level}${item.issuer ? `, ${item.issuer}` : ''}`)).toBeTruthy(),
    );
    achievements.forEach(item => expect(screen.getByText(`${item.title} — ${item.event} (${item.year})`)).toBeTruthy());
    experiences.forEach(item => item.resumeBullets.forEach(bullet => expect(screen.getByText(bullet)).toBeTruthy()));
    expect(screen.queryByText(/ATS COMPLIANT/)).toBeNull();
  });
  it('keeps all professional history in the full CV', () => {
    render(
      <MemoryRouter>
        <CareerDocument variant="cv" />
      </MemoryRouter>,
    );
    experiences.forEach(item => item.responsibilities.forEach(bullet => expect(screen.getByText(bullet)).toBeTruthy()));
    expect(screen.getByRole('heading', { name: 'Professional summary' })).toBeTruthy();
  });
  it('invokes printing only when requested', async () => {
    const print = vi.spyOn(window, 'print').mockImplementation(() => {});
    render(
      <MemoryRouter>
        <CareerDocument variant="resume" />
      </MemoryRouter>,
    );
    expect(print).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole('button', { name: 'Print / save PDF' }));
    expect(print).toHaveBeenCalledOnce();
    print.mockRestore();
  });
});
describe('Route effects', () => {
  it('scrolls and focuses the target on a homepage hash route', async () => {
    render(
      <MemoryRouter initialEntries={['/#about']}>
        <RouteEffects />
        <Routes>
          <Route
            path="/"
            element={
              <section id="about" tabIndex={-1}>
                About
              </section>
            }
          />
        </Routes>
      </MemoryRouter>,
    );
    await waitFor(() => expect(document.activeElement?.id).toBe('about'));
    expect(Element.prototype.scrollIntoView).toHaveBeenCalled();
  });
  it('tolerates malformed URL fragments', async () => {
    render(
      <MemoryRouter initialEntries={['/#%E0%A4%A']}>
        <RouteEffects />
        <p>Page still works</p>
      </MemoryRouter>,
    );
    expect(screen.getByText('Page still works')).toBeTruthy();
  });
});
