import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink } from 'react-router-dom';
import { FiArrowRight, FiX } from 'react-icons/fi';
import { Button, SocialIcons } from './ui';
import ThemeToggle from './ThemeToggle';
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
        <div className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-ink/80 px-6">
          <Link to="/" onClick={onClose} className="truncate font-display text-[22px] leading-none text-ink">
            {profile.name}
          </Link>
          <div className="flex shrink-0 items-center gap-1">
            <ThemeToggle />
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="-mr-2 grid h-10 w-10 place-items-center text-[22px] text-ink transition-colors hover:text-accent"
            >
              <FiX />
            </button>
          </div>
        </div>

        <p className="px-6 pt-6 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">In this edition</p>

        <nav aria-label="Mobile" className="px-6">
          <ol>
            {navLinks.map((link, i) => (
              <li
                key={link.to}
                style={{ transitionDelay: open ? `${90 + i * 45}ms` : '0ms' }}
                className={`border-b border-rule/80 transition duration-500 ease-out motion-reduce:transition-none ${
                  open ? 'translate-x-0 opacity-100' : 'translate-x-6 opacity-0'
                }`}
              >
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `group flex items-center gap-4 py-3.5 ${isActive ? 'text-accent' : 'text-ink'}`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className={`w-6 text-[11px] font-semibold tabular-nums ${isActive ? 'text-accent' : 'text-muted'}`}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {/* current page: underlined, not colour alone */}
                      <span
                        className={`flex-1 font-display text-[28px] leading-none ${
                          isActive ? 'underline decoration-2 underline-offset-[7px]' : ''
                        }`}
                      >
                        {link.label}
                      </span>
                      <FiArrowRight
                        aria-hidden="true"
                        className="text-base opacity-40 transition group-hover:translate-x-0.5 group-hover:opacity-100"
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-auto border-t border-ink/80 px-6 pt-6 pb-8">
          <Button to="/contact" onClick={onClose} className="w-full">
            Let&apos;s Talk <FiArrowRight className="transition-transform group-hover:translate-x-0.5" />
          </Button>
          <a
            href={`mailto:${profile.email}`}
            className="mt-4 block text-center text-[13px] text-ink-soft transition-colors hover:text-accent"
          >
            {profile.email}
          </a>
          <SocialIcons items={socials} className="mt-5 justify-center gap-6 text-[18px]" />
          <p className="mt-6 text-center text-[12px] italic text-muted">Code / Build / Grow</p>
        </div>
      </div>
    </div>,
    document.body,
  );
}
