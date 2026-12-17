import { useState } from 'react';
import { FiPause, FiPlay } from 'react-icons/fi';
import { Slash } from './ui';
import { skillGroups } from '../data/portfolio';

const items = skillGroups.flatMap((group) => group.skills);

/** One pass of the tech list. `ghost` is the outlined copy on the tape behind. */
function TickerRow({ hidden = false, ghost = false }) {
  return (
    <ul
      className={`flex shrink-0 items-center text-[19px] md:text-[24px] ${hidden ? 'motion-reduce:hidden' : ''}`}
      aria-hidden={hidden || undefined}
    >
      {items.map(({ name, icon: Icon }) => (
        <li key={name} className="flex items-center whitespace-nowrap">
          <span className="flex items-center gap-3 px-6 md:px-8">
            <Icon aria-hidden="true" className={`shrink-0 ${ghost ? 'text-neon/40' : ''}`} />
            <span className={`font-display font-bold tracking-[-0.01em] uppercase ${ghost ? 'ghost-text' : ''}`}>
              {name}
            </span>
          </span>
          <Slash className={ghost ? 'bg-neon/30' : 'bg-night'} />
        </li>
      ))}
    </ul>
  );
}

/**
 * The tech stack on two crossing tapes: a lime one in front running left, and an outlined
 * dark one behind running right. Both pause together.
 */
export default function Ticker() {
  const [paused, setPaused] = useState(false);
  const state = paused ? 'is-paused' : '';

  return (
    <section aria-label="Technologies I work with" className="relative overflow-x-clip py-12 md:py-16">
      {/* the tape behind, leaning the other way */}
      <div
        aria-hidden="true"
        className="absolute inset-x-[-6%] top-1/2 -translate-y-1/2 rotate-[2.5deg] border-y border-neon/25 bg-paper-light py-3.5 motion-reduce:hidden md:py-4"
      >
        <div className={`ticker-track ticker-reverse flex ${state}`}>
          <TickerRow ghost />
          <TickerRow ghost />
        </div>
      </div>

      {/* the tape in front */}
      <div className="relative mx-[-6%] -rotate-2 bg-neon py-3.5 text-night shadow-[0_0_70px_-24px_var(--color-neon)] md:py-4">
        <div className="overflow-hidden motion-reduce:overflow-x-auto">
          <div className={`ticker-track flex ${state}`}>
            <TickerRow />
            <TickerRow hidden />
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? 'Resume the tech stack ticker' : 'Pause the tech stack ticker'}
        title={paused ? 'Resume' : 'Pause'}
        className="absolute right-5 bottom-1 grid h-9 w-9 place-items-center rounded-full border border-rule bg-paper text-[14px] text-muted transition-colors hover:border-neon hover:text-neon motion-reduce:hidden md:right-10"
      >
        {paused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}
      </button>
    </section>
  );
}
