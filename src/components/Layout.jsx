import { useEffect } from 'react';
import { Outlet, ScrollRestoration, useLocation, useNavigationType } from 'react-router-dom';
import Masthead from './Masthead';
import Navbar from './Navbar';
import Footer from './Footer';

/** Marks `.reveal-scroll` blocks as visible the first time they enter the viewport. */
function useRevealOnScroll(pathname) {
  useEffect(() => {
    const targets = document.querySelectorAll('#main .reveal-scroll:not([data-visible])');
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

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        onClick={skipToContent}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper-light"
      >
        Skip to content
      </a>
      <Masthead />
      {/* sibling of the page content so it can stay pinned for the whole scroll */}
      <Navbar />
      {/* keyed so each page replays its entrance animation */}
      <main id="main" key={pathname} tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet />
      </main>
      <Footer />
      {/* new pages start at the top; Back/Forward return to where you were */}
      <ScrollRestoration getKey={scrollKey} />
    </div>
  );
}
