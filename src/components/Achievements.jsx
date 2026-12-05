import { Link } from 'react-router-dom';
import { FiArrowRight, FiArrowUpRight, FiAward, FiCheck } from 'react-icons/fi';
import { SectionLabel, externalProps, hasUrl } from './ui';
import { achievements, certificates } from '../data/portfolio';

/** A 24-hour dial: one tick per hour, with a lime ring that sweeps round when it scrolls into view. */
function HourDial({ hours }) {
  const C = 100;
  const ticks = Array.from({ length: 24 }, (_, i) => {
    const angle = (i / 24) * 2 * Math.PI - Math.PI / 2;
    const major = i % 6 === 0;
    const r1 = major ? 72 : 79;
    const r2 = 86;
    return {
      i,
      major,
      x1: C + r1 * Math.cos(angle),
      y1: C + r1 * Math.sin(angle),
      x2: C + r2 * Math.cos(angle),
      y2: C + r2 * Math.sin(angle),
      lx: C + 60 * Math.cos(angle),
      ly: C + 60 * Math.sin(angle),
    };
  });

  return (
    <div className="relative mx-auto aspect-square w-full max-w-60 md:max-w-none">
      <svg viewBox="0 0 200 200" aria-hidden="true" className="block h-full w-full" fill="none">
        <circle cx={C} cy={C} r="94" stroke="currentColor" strokeOpacity="0.16" />
        {ticks.map((t) => (
          <line
            key={t.i}
            x1={t.x1}
            y1={t.y1}
            x2={t.x2}
            y2={t.y2}
            stroke="currentColor"
            strokeOpacity={t.major ? 0.9 : 0.35}
            strokeWidth={t.major ? 1.6 : 1}
            strokeLinecap="round"
          />
        ))}
        {ticks
          .filter((t) => t.major)
          .map((t) => (
            <text
              key={`l${t.i}`}
              x={t.lx}
              y={t.ly}
              fill="currentColor"
              fillOpacity="0.55"
              fontSize="8"
              fontWeight="700"
              letterSpacing="1"
              textAnchor="middle"
              dominantBaseline="central"
            >
              {String(t.i).padStart(2, '0')}
            </text>
          ))}
        <circle
          className="hour-dial-arc"
          cx={C}
          cy={C}
          r="94"
          stroke="var(--color-neon)"
          strokeWidth="3"
          strokeLinecap="round"
          pathLength="100"
          transform={`rotate(-90 ${C} ${C})`}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <span className="block font-display text-[clamp(3.5rem,8vw,5.25rem)] leading-[0.85]">{hours}</span>
          <span className="mt-2 block text-[10px] font-bold uppercase tracking-[0.24em] opacity-70">Hours</span>
        </div>
      </div>
    </div>
  );
}

function FeaturedAchievement({ item }) {
  const meta = [item.kind, item.date].filter(Boolean).join(' · ');

  return (
    <article className="reveal-scroll panel-glow border border-neon/20 bg-panel text-white">
      {/* special-report strap */}
      <div className="flex items-center justify-between gap-4 border-b border-white/15 px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] md:px-8">
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-neon" />
          Special report
        </span>
        <span className="opacity-60">{item.hours}-hour {item.kind.toLowerCase()}</span>
      </div>

      <div className="grid items-center gap-10 p-6 sm:p-8 md:grid-cols-[minmax(0,280px)_1fr] md:gap-14 md:p-10 lg:grid-cols-[minmax(0,320px)_1fr] lg:p-12">
        <HourDial hours={item.hours} />

        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neon">{meta}</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-3">
            <h3 className="font-display text-[clamp(2.4rem,5vw,3.75rem)] leading-none">{item.title}</h3>
            {item.result && (
              <span className="inline-flex items-center gap-1.5 bg-neon px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-night">
                <FiAward aria-hidden="true" /> {item.result}
              </span>
            )}
          </div>

          <p className="mt-5 max-w-xl text-[15.5px] leading-relaxed opacity-80">{item.description}</p>

          {item.project && (
            <p className="mt-4 text-[14px]">
              <span className="text-[10.5px] font-bold uppercase tracking-[0.16em] opacity-60">Built · </span>
              <span className="font-semibold">{item.project}</span>
            </p>
          )}

          {item.highlights?.length > 0 && (
            <ul className="mt-6 grid gap-x-8 gap-y-3 border-t border-white/15 pt-6 sm:grid-cols-2">
              {item.highlights.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-[14px]">
                  <FiCheck aria-hidden="true" className="mt-1 shrink-0 text-neon" />
                  {point}
                </li>
              ))}
            </ul>
          )}

          {hasUrl(item.link) && (
            <a
              href={item.link}
              className="group mt-7 inline-flex items-center gap-2 border border-white/40 px-5 py-2.5 text-[13px] font-semibold transition hover:border-neon hover:bg-neon hover:text-night hover:shadow-neon"
              {...externalProps(item.link)}
            >
              View certificate
              <FiArrowUpRight aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

/** Home page "Achievements" section: the first achievement is featured as a special report. */
export default function Achievements() {
  if (!achievements.length) return null;
  const [featured, ...others] = achievements;

  return (
    <section className="pb-14 md:pb-20" aria-labelledby="achievements">
      <div className="reveal-scroll flex flex-wrap items-end justify-between gap-4">
        <div>
          <SectionLabel>Achievements</SectionLabel>
          <h2 id="achievements" className="mt-3 font-display text-[clamp(2rem,3.6vw,2.75rem)] leading-tight">
            Built Against the Clock
          </h2>
        </div>
        {certificates.length > 0 && (
          <Link
            to="/certificates"
            className="group inline-flex items-center gap-1.5 text-[13px] font-semibold text-accent hover:text-accent-dark"
          >
            View all {certificates.length} certificates
            <FiArrowRight className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        )}
      </div>

      <div className="mt-8">
        <FeaturedAchievement item={featured} />
      </div>

      {others.length > 0 && (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((item) => (
            <li key={item.title} className="reveal-scroll border border-rule bg-paper-light p-5 transition duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lift motion-reduce:transition-none motion-reduce:hover:translate-y-0">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-accent">
                {[item.kind, item.result, item.date].filter(Boolean).join(' · ')}
              </p>
              <h3 className="mt-2 font-display text-2xl leading-tight">{item.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">{item.description}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
