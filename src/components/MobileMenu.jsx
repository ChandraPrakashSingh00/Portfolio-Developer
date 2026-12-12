import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { NavLink } from 'react-router-dom';
import { FiArrowRight, FiX } from 'react-icons/fi';
import Logo from './Logo';
import { Button, Slash, SlashList, SocialIcons } from './ui';
import { navLinks, profile, socials } from '../data/portfolio';

/*
 * Full-screen slide-in menu for small screens. Rendered into <body> so the
 * navbar's transform/backdrop-filter can't trap its fixed positioning.
 */
export default function MobileMenu({ open, onClose, returnFocusRef }) {
  const closeRef = useRef(null);

  // While open: freeze page scroll, close on Escape, and keep focus inside the menu.
  useEffect(() => {
    if (!open) return undefined;

    const { body, documentElement } = document;
    const prevOverflow = body.style.overflow;
    const prevPadding = body.style.paddingRight;
    const scrollbar = window.innerWidth - documentElement.clientWidth;
    body.style.overflow = 'hidden';
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;

    // the page behind the dialog becomes inert, so Tab and screen readers stay in the menu
    const appRoot = document.getElementById('root');
    if (appRoot) appRoot.inert = true;

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    closeRef.current?.focus({ preventScroll: true });

    const returnTarget = returnFocusRef?.current;
    return () => {
      if (appRoot) appRoot.inert = false;
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPadding;
      window.removeEventListener('keydown', onKey);
      // the Menu button is hidden on wide screens (menu closed by a resize): fall back to the page
      const visible = returnTarget && returnTarget.getClientRects().length > 0;
      (visible ? returnTarget : document.getElementById('main'))?.focus({ preventScroll: true });
    };
  }, [open, onClose, returnFocusRef]);

  // Close if the viewport grows past the mobile breakpoint.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e) => {
      if (e.matches) onClose();
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [onClose]);

  return createPortal(
    <div className={`fixed inset-0 z-50 lg:hidden ${open ? '' : 'pointer-events-none'}`} inert={!open}>
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`absolute inset-0 bg-black/50 backdrop-blur-[2px] transition-opacity duration-300 motion-reduce:transition-none ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <div
        id="mobile-nav"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className={`absolute inset-y-0 right-0 flex w-full flex-col overflow-y-auto bg-paper transition-[translate,box-shadow] duration-300 ease-out motion-reduce:transition-none sm:w-96 ${
          open ? 'translate-x-0 shadow-[-20px_0_60px_-30px_rgba(0,0,0,0.6)]' : 'translate-x-full shadow-none'
        }`}
      >
        <div className="flex h-18 shrink-0 items-center justify-between gap-3 px-5">
          <Logo onClick={onClose} />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line text-[20px] text-ink transition-colors hover:border-neon hover:text-accent"
          >
            <FiX aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile" className="px-5 pt-6">
          <ul>
            {navLinks.map((link, i) => (
              <li
                key={link.to}
                style={{ transitionDelay: open ? `${60 + i * 35}ms` : '0ms' }}
                className={`transition duration-400 ease-out motion-reduce:transition-none ${
                  open ? 'translate-x-0 opacity-100' : 'translate-x-6 opacity-0'
                }`}
              >
                <NavLink
                  viewTransition
                  to={link.to}
                  end={link.to === '/'}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 py-2.5 font-display text-[30px] leading-tight font-bold tracking-[-0.02em] transition-colors hover:text-accent ${
                      isActive ? 'text-ink' : 'text-ink-soft'
                    }`
                  }
                >
                  {/* current page: marked by the slash, not colour alone */}
                  {({ isActive }) => (
                    <>
                      {isActive && <Slash />}
                      {link.label}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-auto px-5 pt-8 pb-8">
          <Button to="/contact" onClick={onClose} className="w-full">
            Let&apos;s Talk
            <FiArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
          </Button>
          <div className="mt-6 flex items-center justify-between gap-4">
            <SocialIcons items={socials} />
            <SlashList items={['Code', 'Build', 'Grow']} className="text-[14px] text-muted" />
          </div>
          <a
            href={`mailto:${profile.email}`}
            className="mt-5 block text-[15px] text-ink-soft transition-colors hover:text-accent"
          >
            {profile.email}
          </a>
        </div>
      </div>
    </div>,
    document.body,
  );
}
