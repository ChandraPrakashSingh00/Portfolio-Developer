import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowUpRight, FiMoon, FiSun } from 'react-icons/fi';
import { CountUp, LocalTime, istHour } from './ui';
import { experience, profile, stats } from '../data/portfolio';

const currentRole = experience.find((job) => job.current);
const isFreelancing = currentRole?.type === 'Freelance';

/** A wireframe globe; its meridians sweep round so it seems to spin. India is marked. */
function Globe({ className = '' }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className={`globe ${className}`} fill="none">
      <circle cx="60" cy="60" r="54" stroke="currentColor" strokeOpacity="0.45" />
      <ellipse cx="60" cy="60" rx="54" ry="18" stroke="currentColor" strokeOpacity="0.2" />
      <path d="M6 60h108" stroke="currentColor" strokeOpacity="0.3" />
      <path d="M14 33h92M14 87h92" stroke="currentColor" strokeOpacity="0.16" />
      {[0, 1, 2, 3].map((i) => (
        <ellipse
          key={i}
          className="globe-meridian"
          style={{ animationDelay: `${i * -2.5}s` }}
          cx="60"
          cy="60"
          rx="54"
          ry="54"
          stroke="currentColor"
          strokeOpacity="0.35"
        />
      ))}
      <circle cx="78" cy="46" r="7" className="globe-ping" fill="var(--color-neon)" fillOpacity="0.35" />
      <circle cx="78" cy="46" r="3" fill="var(--color-neon)" />
    </svg>
  );
}

/** Sun by day, moon by night, going by the hour in India. */
function DayNight() {
  const [hour, setHour] = useState(istHour);
  useEffect(() => {
    const id = setInterval(() => setHour(istHour()), 60_000);
    return () => clearInterval(id);
  }, []);
  const day = hour >= 6 && hour < 18;
  const Icon = day ? FiSun : FiMoon;
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-rule px-3 py-1 text-[13px] text-ink-soft">
      <Icon aria-hidden="true" className="text-accent" /> {day ? 'Daytime' : 'Night'} in India
    </span>
  );
}

const tile = 'reveal-scroll relative overflow-hidden rounded-panel p-6 sm:p-7';

/**
 * Home page bento under the hero: what I'm doing now, the time where I am, and the numbers,
 * each counting up as it comes into view.
 */
export default function AtAGlance() {
  return (
    <section aria-label="At a glance" className="grid grid-cols-2 gap-4 pb-6 md:gap-5 lg:grid-cols-12 lg:pb-10">
      {/* what I'm doing now */}
      {currentRole && (
        <Link
          viewTransition
          to="/experience"
          className={`${tile} group col-span-2 flex min-h-56 flex-col justify-between bg-neon text-night lg:col-span-6`}
        >
          <div aria-hidden="true" className="absolute -inset-y-6 right-[6%] flex gap-4 opacity-60">
            <span className="w-16 -skew-x-12 rounded-[22px] bg-night/8" />
            <span className="w-7 -skew-x-12 rounded-[22px] bg-night/8" />
          </div>
          <div className="relative flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-night px-3 py-1 text-[13px] font-semibold text-neon">
              <span aria-hidden="true" className="relative flex h-2 w-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-neon/70 motion-reduce:hidden" />
                <span className="relative h-2 w-2 rounded-full bg-neon" />
              </span>
              {isFreelancing ? 'Open to work' : 'Currently'}
            </span>
            <span className="grid h-11 w-11 place-items-center rounded-full border border-night/30 text-[19px] transition-transform duration-300 group-hover:rotate-45 motion-reduce:transition-none">
              <FiArrowUpRight aria-hidden="true" />
            </span>
          </div>
          <div className="relative mt-8">
            <p className="text-[14px] font-semibold tracking-[0.18em] uppercase opacity-70">Right now</p>
            <p className="mt-1 font-display text-[clamp(1.8rem,3.4vw,2.7rem)] leading-[1.02] font-bold tracking-[-0.03em]">
              {currentRole.role}
            </p>
            <p className="mt-2 max-w-[44ch] text-[15px] leading-relaxed font-medium opacity-80">
              {currentRole.description}
            </p>
          </div>
        </Link>
      )}

      {/* the time where I am */}
      <div className={`${tile} col-span-2 flex min-h-56 flex-col justify-between neon-card lg:col-span-6`} style={{ '--d': 1 }}>
        <Globe className="pointer-events-none absolute -right-10 -bottom-12 w-44 text-neon opacity-50 sm:right-4 sm:-bottom-6 sm:w-52 sm:opacity-100 lg:w-56" />
        <div className="relative flex flex-wrap items-center justify-between gap-3">
          <p className="text-[14px] font-semibold tracking-[0.18em] text-muted uppercase">Local time</p>
          <DayNight />
        </div>
        <div className="relative mt-8">
          <LocalTime
            seconds
            className="block font-display text-[clamp(2.2rem,4.6vw,3.6rem)] leading-none font-bold tracking-[-0.03em] text-ink"
          />
          <p className="mt-3 text-[15px] text-ink-soft">
            {profile.location} · IST (UTC+5:30)
          </p>
        </div>
      </div>

      {/* the numbers */}
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className={`${tile} group flex min-h-40 flex-col justify-between neon-card transition-colors duration-300 hover:border-accent/60 lg:col-span-3`}
          style={{ '--d': i % 4 }}
        >
          <div className="flex items-start justify-between gap-3 text-[14px]">
            <span className="text-ink-soft">{stat.label}</span>
            <span aria-hidden="true" className="font-semibold text-muted tabular-nums">
              /0{i + 1}
            </span>
          </div>
          <CountUp
            value={stat.value}
            className="mt-6 block font-display text-[clamp(2.6rem,4.6vw,3.8rem)] leading-none font-bold tracking-[-0.04em] transition-colors duration-300 group-hover:text-accent"
          />
        </div>
      ))}
    </section>
  );
}
