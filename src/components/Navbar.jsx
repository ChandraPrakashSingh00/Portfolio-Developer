import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FiArrowRight, FiMenu } from 'react-icons/fi';
import { Container } from './ui';
import MobileMenu from './MobileMenu';
import ThemeToggle from './ThemeToggle';
import { navLinks, profile } from '../data/portfolio';

function formatDate(date) {
  const weekday = date.toLocaleDateString('en-GB', { weekday: 'short' });
  const month = date.toLocaleDateString('en-GB', { month: 'long' });
  return `${weekday}, ${date.getDate()} ${month} ${date.getFullYear()}`;
}

/**
 * `stuck` turns true once the bar is pinned to the top of the viewport.
 * The reading-progress line is updated straight on the DOM so scrolling never re-renders.
 */
function useStickyBar(sentinelRef, progressRef, pathname) {
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setStuck((sentinelRef.current?.getBoundingClientRect().top ?? 0) < 0);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, [sentinelRef, progressRef, pathname]);

  return stuck;
}

// The underline sits just under the label — never on the bar's rules or the progress line.
const desktopLink = ({ isActive }) =>
  `relative py-1 text-[13.5px] transition-colors duration-200 hover:text-accent after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-center after:rounded-full after:bg-accent after:shadow-[0_0_8px_var(--color-accent)] after:transition-transform after:duration-300 hover:after:scale-x-100 motion-reduce:after:transition-none ${
    isActive ? 'text-accent after:scale-x-100' : 'text-ink after:scale-x-0'
  }`;

// Two elements sharing one grid cell, cross-fading between the resting and pinned states.
const swap = (visible, offset) =>
  `col-start-1 row-start-1 transition duration-300 motion-reduce:transition-none ${
    visible ? 'translate-y-0 opacity-100' : `pointer-events-none opacity-0 ${offset}`
  }`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const sentinelRef = useRef(null);
  const progressRef = useRef(null);
  const menuButtonRef = useRef(null);
  const { pathname } = useLocation();
  const stuck = useStickyBar(sentinelRef, progressRef, pathname);

  const closeMenu = useCallback(() => setOpen(false), []);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <div ref={sentinelRef} aria-hidden="true" className="h-px" />

      <div
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 motion-reduce:transition-none ${
          stuck
            ? 'border-accent/15 bg-paper/85 shadow-[0_12px_30px_-24px_rgba(0,0,0,0.55)] backdrop-blur-md'
            : 'border-transparent'
        }`}
      >
        <Container>
          <div
            className={`grid h-14 grid-cols-[1fr_auto] items-center gap-4 border-t-[3px] border-b border-double transition-colors duration-300 lg:grid-cols-[1fr_auto_1fr] ${
              stuck ? 'border-transparent' : 'border-ink/85'
            }`}
          >
            {/* left: dateline at rest, masthead logo once pinned */}
            <div className="grid min-w-0 items-center">
              <time
                aria-hidden={stuck}
                className={`${swap(!stuck, '-translate-y-2')} truncate text-[10px] font-semibold uppercase tracking-[0.14em] sm:text-[11px]`}
              >
                {formatDate(new Date())}
              </time>
              <Link
                to="/"
                tabIndex={stuck ? 0 : -1}
                aria-hidden={!stuck}
                aria-label={`${profile.name} — Home`}
                className={`${swap(stuck, 'translate-y-2')} group flex min-w-0 items-center gap-2.5 text-ink`}
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center border border-ink font-display text-[14px] leading-none transition group-hover:border-neon group-hover:bg-neon group-hover:text-night group-hover:shadow-neon">
                  CP
                </span>
                <span className="truncate font-display text-[17px] leading-none sm:text-[19px]">{profile.name}</span>
              </Link>
            </div>

            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-6 xl:gap-8">
                {navLinks.map((link) => (
                  <li key={link.to}>
                    <NavLink to={link.to} end={link.to === '/'} className={desktopLink}>
                      {link.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            {/* right: actions */}
            <div className="flex items-center justify-end gap-2 sm:gap-3">
              <ThemeToggle className="hidden sm:grid" />
              <Link
                to="/contact"
                className="group hidden items-center gap-2 bg-ink px-4 py-2 text-[12px] font-semibold tracking-wide text-paper-light transition-[background-color,color,box-shadow] duration-200 hover:bg-neon hover:text-night hover:shadow-neon sm:inline-flex"
              >
                Let&apos;s Talk
                <FiArrowRight className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setOpen(true)}
                aria-expanded={open}
                aria-controls="mobile-nav"
                className="-mr-1 flex h-9 items-center gap-2 px-1 text-ink transition-colors hover:text-accent lg:hidden"
              >
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em]">Menu</span>
                <FiMenu className="text-xl" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Container>

        {/* reading progress */}
        <div
          ref={progressRef}
          aria-hidden="true"
          style={{ transform: 'scaleX(0)' }}
          className={`absolute inset-x-0 -bottom-px h-0.5 origin-left bg-neon shadow-[0_0_10px_var(--color-neon)] transition-opacity duration-300 ${
            stuck ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>

      <MobileMenu open={open} onClose={closeMenu} returnFocusRef={menuButtonRef} />
    </>
  );
}
