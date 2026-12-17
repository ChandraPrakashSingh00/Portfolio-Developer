import { useEffect } from 'react';
import { Outlet, ScrollRestoration, useLocation, useNavigationType } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import NeuralField from './NeuralField';
import Preloader from './Preloader';
import Cursor from './Cursor';
import OfferPopup from './OfferPopup';
import { SlashField } from './ui';

/** Marks `.reveal-scroll` blocks as visible the first time they enter the viewport. */
function useRevealOnScroll(pathname) {
  useEffect(() => {
    const targets = document.querySelectorAll(
      '#main .reveal-scroll:not([data-visible]), footer .reveal-scroll:not([data-visible])',
    );
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.setAttribute('data-visible', ''));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.setAttribute('data-visible', '');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);
}

/** Feeds the pointer's position to the panel under it, for the light that follows (see .neon-card). */
function usePanelLight() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return undefined;
    const onMove = (e) => {
      const panel = e.target.closest?.('.neon-card');
      if (!panel) return;
      const box = panel.getBoundingClientRect();
      panel.style.setProperty('--mx', `${e.clientX - box.left}px`);
      panel.style.setProperty('--my', `${e.clientY - box.top}px`);
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    return () => document.removeEventListener('pointermove', onMove);
  }, []);
}

/*
 * Every fresh page load gets the location key "default", so by default a scroll position
 * saved on one page would be restored on whichever page is loaded next in the tab.
 * Keying initial loads by path keeps "reload stays put" without that leak.
 */
const scrollKey = (location) => (location.key === 'default' ? `initial:${location.pathname}` : location.key);

const focusMain = () => document.getElementById('main')?.focus({ preventScroll: true });

/*
 * <main> is re-mounted on every page change, which drops keyboard focus to <body>.
 * After a link navigation, move focus to the new page so screen readers announce it;
 * Back/Forward (POP) and the first load are left alone.
 */
function useFocusOnNavigate(pathname) {
  const navigationType = useNavigationType();
  useEffect(() => {
    if (navigationType !== 'POP') focusMain();
  }, [pathname, navigationType]);
}

// Handled in JS so it doesn't add a hash entry to the history (or fight scroll restoration).
function skipToContent(e) {
  e.preventDefault();
  const main = document.getElementById('main');
  main?.scrollIntoView();
  main?.focus({ preventScroll: true });
}

export default function Layout() {
  const { pathname } = useLocation();
  useRevealOnScroll(pathname);
  useFocusOnNavigate(pathname);
  usePanelLight();

  return (
    <div className="relative flex min-h-screen flex-col">
      <NeuralField />
      {/* Home has its own slashes around the portrait */}
      {pathname !== '/' && <SlashField />}
      <a
        href="#main"
        onClick={skipToContent}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-neon focus:px-5 focus:py-2.5 focus:font-semibold focus:text-night"
      >
        Skip to content
      </a>
      {/* sibling of the page content so it can stay pinned for the whole scroll */}
      <Navbar />
      {/* keyed so each page replays its entrance animation */}
      <main id="main" key={pathname} tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet />
      </main>
      <Footer />
      {/* new pages start at the top; Back/Forward return to where you were */}
      <ScrollRestoration getKey={scrollKey} />
      <Cursor />
      <Preloader />
      <OfferPopup />
    </div>
  );
}
