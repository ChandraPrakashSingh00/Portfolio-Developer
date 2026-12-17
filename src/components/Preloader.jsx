import { useEffect, useRef, useState } from 'react';
import { Slash } from './ui';
import { profile } from '../data/portfolio';

const COUNT_MS = 1150;
const LEAVE_MS = 1100;

/**
 * Every page load (first visit or reload) opens on the C/P mark and a 000→100 counter; then the
 * black curtain and a lime one behind it lift away on a 12° lean, and the page's own entrance
 * plays underneath. Moving between pages inside the site doesn't bring it back.
 *
 * index.html decides before the first paint whether to show it (never with reduced motion) by
 * putting `is-loading` on <html>; that class also holds the page's entrance animations until
 * the curtain lifts.
 */
export default function Preloader() {
  const [phase, setPhase] = useState(() =>
    document.documentElement.classList.contains('is-loading') ? 'count' : 'done',
  );
  const countRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    if (phase !== 'count') return undefined;
    document.body.style.overflow = 'hidden';

    const start = performance.now();
    let frame = 0;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / COUNT_MS);
      const eased = 1 - (1 - t) ** 3;
      if (countRef.current) countRef.current.textContent = String(Math.round(eased * 100)).padStart(3, '0');
      if (barRef.current) barRef.current.style.transform = `scaleX(${eased})`;
      if (t < 1) frame = requestAnimationFrame(tick);
      else setPhase('leave');
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [phase]);

  useEffect(() => {
    if (phase === 'count') return undefined;
    // the page's entrance plays while the curtain lifts
    document.documentElement.classList.remove('is-loading');
    document.body.style.overflow = '';
    if (phase === 'done') return undefined;
    const id = setTimeout(() => setPhase('done'), LEAVE_MS);
    return () => clearTimeout(id);
  }, [phase]);

  if (phase === 'done') return null;
  const leaving = phase === 'leave' ? 'is-leaving' : '';

  return (
    <div aria-hidden="true" className="fixed inset-0 z-100">
      <div className={`intro-curtain intro-curtain-lime bg-neon ${leaving}`} />
      <div className={`intro-curtain flex flex-col justify-between bg-night p-6 md:p-10 ${leaving}`}>
        <div className="flex justify-between text-[12px] font-semibold tracking-[0.24em] text-muted uppercase">
          <span>Portfolio</span>
          <span>© {new Date().getFullYear()}</span>
        </div>

        <div className="text-center">
          <p className="intro-mark inline-flex items-center gap-[0.12em] font-display text-[clamp(4rem,13vw,9rem)] leading-none font-bold text-ink">
            <span>C</span>
            <Slash className="intro-slash bg-neon shadow-neon" />
            <span>P</span>
          </p>
          <p className="intro-name mt-5 text-[14px] font-semibold tracking-[0.24em] text-ink-soft uppercase md:text-[15px]">
            {profile.name}
          </p>
        </div>

        <div>
          <div className="flex items-end justify-between gap-6">
            <span className="text-[12px] font-semibold tracking-[0.24em] text-muted uppercase">{profile.role}</span>
            <span
              ref={countRef}
              className="font-display text-[clamp(3.2rem,9vw,7rem)] leading-[0.8] font-bold tracking-[-0.04em] text-accent tabular-nums"
            >
              000
            </span>
          </div>
          <div className="mt-5 h-0.5 bg-rule">
            <div ref={barRef} className="h-full origin-left bg-neon shadow-neon" style={{ transform: 'scaleX(0)' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
