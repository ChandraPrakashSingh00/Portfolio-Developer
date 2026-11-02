import { Link } from 'react-router-dom';
import { Container } from './ui';
import { profile } from '../data/portfolio';

export default function Masthead() {
  return (
    <header className="pt-3 md:pt-5">
      <Container>
        <div className="grid grid-cols-2 items-center gap-4 border-b border-ink/80 pb-2 text-[10px] font-semibold uppercase tracking-[0.14em] sm:text-[11px] lg:grid-cols-[1fr_auto_1fr]">
          <span>{profile.location}</span>
          <span className="hidden text-center whitespace-nowrap lg:block">{profile.tagline}</span>
          <span className="text-right">Est. {profile.established}</span>
        </div>

        <Link
          to="/"
          className="block py-3 text-center font-display text-[clamp(1.75rem,8.4vw,4.6rem)] leading-none tracking-[-0.01em] text-ink md:py-4"
        >
          {profile.name}
        </Link>
      </Container>
    </header>
  );
}
