import { useCallback, useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { FiMenu } from 'react-icons/fi';
import { Button } from './ui';
import Logo from './Logo';
import MobileMenu from './MobileMenu';
import { navLinks } from '../data/portfolio';

/**
 * `scrolled` turns true once the page has moved off the top.
 * The reading-progress line is updated straight on the DOM so scrolling never re-renders.
 */
function useScrollState(progressRef, pathname) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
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
  }, [progressRef, pathname]);

  return scrolled;
}

// The current page is marked by a small slash under its label, not by colour alone.
const desktopLink = ({ isActive }) =>
  `relative py-2 text-[15px] transition-colors duration-200 hover:text-accent after:absolute after:-bottom-0.5 after:left-1/2 after:h-1 after:w-5 after:-translate-x-1/2 after:-skew-x-[30deg] after:rounded-full after:bg-neon after:transition-opacity ${
    isActive ? 'text-ink after:opacity-100' : 'text-ink-soft after:opacity-0'
  }`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const progressRef = useRef(null);
  const menuButtonRef = useRef(null);
  const { pathname } = useLocation();
  const scrolled = useScrollState(progressRef, pathname);

  const closeMenu = useCallback(() => setOpen(false), []);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      {/* at the top it's a plain bar; once the page moves it gathers into a floating pill.
          The header keeps its height either way, so nothing below it jumps. */}
      <header className="site-header sticky top-0 z-40 h-18">
        <div
          className={`mx-auto flex h-full w-full transition-[max-width,padding] duration-500 ease-[cubic-bezier(0.3,0.7,0.2,1)] motion-reduce:transition-none ${
            scrolled ? 'max-w-280 px-3 py-2 md:px-6' : 'max-w-336 px-5 md:px-10'
          }`}
        >
          <div
            className={`relative flex w-full items-center justify-between gap-6 rounded-full border transition-[background-color,border-color,padding,box-shadow] duration-500 motion-reduce:transition-none ${
              scrolled
                ? 'border-neon/25 bg-paper/80 pr-2 pl-3 shadow-[0_14px_40px_-18px_rgb(0_0_0/0.9),0_0_34px_-16px_rgb(184_255_0/0.4)] backdrop-blur-md md:pl-4'
                : 'border-transparent'
            }`}
          >
            <Logo />

            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-7">
                {navLinks.map((link) => (
                  <li key={link.to}>
                    <NavLink viewTransition to={link.to} end={link.to === '/'} className={desktopLink}>
                      {link.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex shrink-0 items-center gap-3">
              <Button to="/contact" className="py-2.5 max-sm:hidden lg:max-xl:hidden">
                Let&apos;s Talk
              </Button>
              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                aria-expanded={open}
                aria-controls="mobile-nav"
                className="grid h-11 w-11 place-items-center rounded-full border border-line text-[20px] text-ink transition-colors hover:border-neon hover:text-accent lg:hidden"
              >
                <FiMenu aria-hidden="true" />
              </button>
            </div>

            {/* reading progress, along the foot of the pill */}
            <div aria-hidden="true" className="absolute inset-x-6 -bottom-px h-0.5 overflow-hidden rounded-full">
              <div
                ref={progressRef}
                style={{ transform: 'scaleX(0)' }}
                className={`h-full origin-left bg-neon transition-opacity duration-300 ${scrolled ? 'opacity-100' : 'opacity-0'}`}
              />
            </div>
          </div>
        </div>
      </header>

      <MobileMenu open={open} onClose={closeMenu} returnFocusRef={menuButtonRef} />
    </>
  );
}
