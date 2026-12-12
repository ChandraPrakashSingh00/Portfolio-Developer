import { useState } from 'react';
import { FiPause, FiPlay } from 'react-icons/fi';
import { Slash } from './ui';
import { skillGroups } from '../data/portfolio';

const items = skillGroups.flatMap((group) => group.skills);

function TickerRow({ hidden = false }) {
  return (
    <ul
      className={`flex shrink-0 items-center text-[19px] md:text-[22px] ${hidden ? 'motion-reduce:hidden' : ''}`}
      aria-hidden={hidden || undefined}
    >
      {items.map(({ name, icon: Icon, color }) => (
        <li key={name} className="group flex items-center whitespace-nowrap">
          <span className="flex items-center gap-3 px-7 md:px-9">
            {/* white like the text; the brand colour shows on hover */}
            <Icon
              aria-hidden="true"
              style={{ '--brand': color ?? 'currentColor' }}
              className="shrink-0 transition-colors duration-300 group-hover:text-(--brand)"
            />
            <span className="font-display font-semibold tracking-[-0.01em]">{name}</span>
          </span>
          <Slash />
        </li>
      ))}
    </ul>
  );
}

/** Full-width strip listing the tech stack. */
export default function Ticker() {
  const [paused, setPaused] = useState(false);

  return (
    <section aria-label="Technologies I work with" className="border-y border-rule">
      <div className="flex items-stretch">
        {/* soft fade at both ends; with reduced motion it's a scrollable list */}
        <div className="flex min-w-0 flex-1 overflow-hidden py-6 mask-[linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)] motion-reduce:overflow-x-auto">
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
          className="grid w-12 shrink-0 place-items-center text-[16px] text-muted transition-colors hover:text-neon motion-reduce:hidden md:w-16"
        >
          {paused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}
        </button>
      </div>
    </section>
  );
}
