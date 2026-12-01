import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import Logo from './Logo';
import { navLinks, personalInfo } from '../constants';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)');
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (!open) {
      if (element.open) element.close();
      return;
    }
    const previousOverflow = document.body.style.overflow;
    const triggerElement = trigger.current;
    element.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
      if (triggerElement?.getClientRects().length) triggerElement.focus();
    };
  }, [open]);

  return (
    <>
      <nav
        aria-label="Main navigation"
        className="site-nav fixed inset-x-0 top-0 z-50 bg-primary/95 border-b border-white/10"
      >
        <div className="container-page h-20 flex items-center justify-between gap-4">
          <Logo />
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(({ id, link }) => (
              <Link key={id} to={`/#${link}`} className="nav-link capitalize">
                {link}
              </Link>
            ))}
            <Link to={personalInfo.resumePath} className="btn btn-primary ml-3">
              Resume
            </Link>
          </div>
          <button
            ref={trigger}
            type="button"
            className="lg:hidden p-3 rounded-lg border border-white/20 text-secondary"
            aria-label="Open navigation"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-haspopup="dialog"
            onClick={() => setOpen(true)}
          >
            <Bars3Icon className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>
      </nav>
      <dialog
        ref={dialog}
        id="mobile-navigation"
        aria-labelledby="navigation-title"
        className="mobile-navigation"
        onCancel={() => setOpen(false)}
        onClose={() => setOpen(false)}
        onClick={event => {
          if (event.target === event.currentTarget) setOpen(false);
        }}
      >
        {/* Rendered only while open, so the menu's heading isn't in the page outline before the <h1>. */}
        {open && (
          <div className="min-h-full p-6 flex flex-col" onClick={event => event.stopPropagation()}>
            <div className="flex items-center justify-between gap-4 mb-6">
              <h2 id="navigation-title" className="text-xl font-bold text-textPrimary">
                Navigation
              </h2>
              <button
                type="button"
                autoFocus
                aria-label="Close navigation"
                className="p-3 text-secondary rounded-lg border border-white/20"
                onClick={() => setOpen(false)}
              >
                <XMarkIcon className="w-6 h-6" aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {navLinks.map(({ id, link }) => (
                <Link
                  key={id}
                  to={`/#${link}`}
                  onClick={() => setOpen(false)}
                  className="capitalize rounded-lg px-4 py-3 text-textPrimary hover:bg-white/10"
                >
                  {link}
                </Link>
              ))}
            </nav>
            <div className="mt-6 pt-6 border-t border-white/10 flex flex-col gap-3">
              <Link to={personalInfo.resumePath} onClick={() => setOpen(false)} className="btn btn-primary">
                View resume
              </Link>
              <Link to={personalInfo.cvPath} onClick={() => setOpen(false)} className="btn">
                View full CV
              </Link>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
};
export default Navbar;
