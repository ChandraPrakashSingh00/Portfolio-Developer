import { useState } from 'react';
import { FiPause, FiPlay } from 'react-icons/fi';
import { skillGroups } from '../data/portfolio';

const items = skillGroups.flatMap((group) => group.skills);

function TickerRow({ hidden = false }) {
  return (
    <ul
      className={`flex shrink-0 items-center ${hidden ? 'motion-reduce:hidden' : ''}`}
      aria-hidden={hidden || undefined}
    >
      {items.map(({ name, icon: Icon, color }) => (
        <li key={name} className="group flex items-center whitespace-nowrap">
          <span className="flex items-center gap-2.5 px-6 md:px-7">
            {/* printed in ink like the text; the brand colour shows on hover */}
            <Icon
              aria-hidden="true"
              style={{ '--brand': color ?? 'currentColor' }}
              className="shrink-0 text-[17px] opacity-80 transition duration-300 group-hover:text-(--brand) group-hover:opacity-100 md:text-[19px]"
            />
            <span className="font-display text-[17px] leading-none md:text-[19px]">{name}</span>
          </span>
          <span aria-hidden="true" className="twinkle text-[10px] text-neon">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Full-bleed "breaking news" strip listing the tech stack. */
export default function Ticker() {
  const [paused, setPaused] = useState(false);

  return (
    <section aria-label="Technologies I work with" className="border-y border-neon/25 bg-panel text-white">
      <div className="flex items-stretch">
        <p className="relative z-10 flex shrink-0 items-center gap-2 bg-neon px-4 text-[10px] font-bold uppercase tracking-[0.2em] text-night shadow-[8px_0_22px_-6px_color-mix(in_oklab,var(--color-neon)_45%,transparent)] md:px-6 md:text-[11px]">
          <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse rounded-full bg-night" />
          Tech Stack
        </p>
        {/* soft fade at both ends so items glide in and out; with reduced motion it's a scrollable list */}
        <div className="flex min-w-0 flex-1 overflow-hidden py-4 mask-[linear-gradient(to_right,transparent,#000_3%,#000_92%,transparent)] motion-reduce:overflow-x-auto">
          <div className={`ticker-track flex ${paused ? 'is-paused' : ''}`}>
            <TickerRow />
            <TickerRow hidden />
          </div>
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Resume the tech stack ticker' : 'Pause the tech stack ticker'}
          title={paused ? 'Resume' : 'Pause'}
          className="grid w-11 shrink-0 place-items-center border-l border-white/15 text-[15px] text-white/75 transition-colors hover:text-neon motion-reduce:hidden md:w-12"
        >
          {paused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}
        </button>
      </div>
    </section>
  );
}
