import { NavLink } from 'react-router-dom';
import { FaHeart } from 'react-icons/fa6';
import { FiArrowUp } from 'react-icons/fi';
import { Container, SlashList, SocialIcons } from './ui';
import { navLinks, profile, socials } from '../data/portfolio';

function scrollToTop() {
  const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
  document.getElementById('main')?.focus({ preventScroll: true });
}

/** The first name drawn across the full width of the footer: its outline traces itself in, then fills lime on hover. */
function Wordmark() {
  const first = profile.name.split(' ')[0].toUpperCase();
  return (
    <div aria-hidden="true" className="footer-wordmark reveal-scroll mt-12 select-none md:mt-16">
      <svg viewBox="0 0 1000 184" className="block w-full overflow-visible">
        <text x="2" y="178" textLength="996" lengthAdjust="spacingAndGlyphs" fontSize="240">
          {first}
        </text>
      </svg>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-rule md:mt-20">
      <Container className="pt-12 pb-8 md:pt-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.2fr] lg:gap-16">
          <div className="sm:max-lg:col-span-2">
            <p className="font-display text-[1.4rem] leading-tight font-bold tracking-[-0.02em]">{profile.name}</p>
            <p className="mt-2 text-[15px] text-ink-soft">{profile.tagline}</p>
            <SocialIcons items={socials} className="mt-6" />
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-8 gap-y-3 text-[15px]">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    viewTransition
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `transition-colors hover:text-accent ${
                        isActive ? 'text-accent underline decoration-2 underline-offset-[6px]' : 'text-ink-soft'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <address className="space-y-3 text-[15px] text-ink-soft not-italic">
            <p>
              <a href={`mailto:${profile.email}`} className="wrap-break-word transition-colors hover:text-accent">
                {profile.email}
              </a>
            </p>
            <p>
              <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="transition-colors hover:text-accent">
                {profile.phone}
              </a>
            </p>
            <p>{profile.locationFull}</p>
          </address>
        </div>

        <SlashList
          items={['Better Code', 'Better Tomorrow']}
          className="mt-14 font-display text-[clamp(2.1rem,5.3vw,4.35rem)] leading-[1.05] font-bold tracking-[-0.035em] md:mt-20"
        />

        <div className="mt-10 flex flex-col gap-4 border-t border-rule pt-6 text-[14px] text-muted lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5">
            Made with <FaHeart className="text-accent" aria-label="love" /> using React and Tailwind CSS.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-1.5 self-start font-semibold text-ink transition-colors hover:text-accent lg:self-auto"
          >
            Back to top
            <FiArrowUp className="transition-transform group-hover:-translate-y-0.5" aria-hidden="true" />
          </button>
        </div>

        <Wordmark />
      </Container>
    </footer>
  );
}
