import { Link, NavLink } from 'react-router-dom';
import { FaHeart } from 'react-icons/fa6';
import { FiArrowUp } from 'react-icons/fi';
import { Container, HandNote, SocialIcons } from './ui';
import { navLinks, profile, socials } from '../data/portfolio';

function scrollToTop() {
  const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
  document.getElementById('main')?.focus({ preventScroll: true });
}

export default function Footer() {
  return (
    <footer className="mt-16 md:mt-24">
      <Container>
        <div className="border-t border-ink/80 pt-10 pb-6 md:pt-12">
          <div className="text-center">
            <Link to="/" className="font-display text-[2rem] leading-none text-ink md:text-4xl">
              {profile.name}
            </Link>
            <p className="mt-2 text-sm text-ink-soft">{profile.tagline}</p>

            <nav aria-label="Footer" className="mt-7">
              <ul className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-[13px]">
                {navLinks.map((link) => (
                  <li key={link.to}>
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      className={({ isActive }) =>
                        `transition-colors hover:text-accent ${isActive ? 'text-accent underline decoration-2 underline-offset-[6px]' : 'text-ink'}`
                      }
                    >
                      {link.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="mt-8 flex items-end justify-between gap-6">
            <SocialIcons items={socials} className="gap-5 text-[17px]" />

            <HandNote className="ml-auto -rotate-6 text-right text-xl md:text-[22px]">
              <span className="block">“Better Code</span>
              <span className="block pr-1">Better Tomorrow”</span>
            </HandNote>
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-rule pt-4 text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <p className="flex items-center gap-1.5">
                Made with <FaHeart className="heartbeat text-accent" aria-label="love" /> using React • Tailwind CSS.
              </p>
              <button
                type="button"
                onClick={scrollToTop}
                className="group inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:text-accent"
              >
                Back to top
                <FiArrowUp className="transition-transform group-hover:-translate-y-0.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
