import { Link } from 'react-router-dom';
import { Slash } from './ui';
import { profile } from '../data/portfolio';

/** C/P: the initials around the brand slash, with the full name beside them. */
export default function Logo({ onClick }) {
  return (
    <Link
      viewTransition
      to="/"
      onClick={onClick}
      aria-label={`${profile.name} — Home`}
      className="group flex min-w-0 items-center gap-3 text-ink"
    >
      <span className="flex h-10 shrink-0 items-center gap-[3px] rounded-xl border border-line px-2.5 font-display text-[17px] font-bold transition-colors group-hover:border-neon">
        C<Slash />P
      </span>
      <span className="truncate text-[15px] font-semibold">{profile.name}</span>
    </Link>
  );
}
