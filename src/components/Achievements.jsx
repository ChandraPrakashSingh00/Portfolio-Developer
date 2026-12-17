import { Link } from 'react-router-dom';
import { FiArrowRight, FiArrowUpRight, FiAward, FiCheck } from 'react-icons/fi';
import { Button, SectionHeading, hasUrl } from './ui';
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
    <div className="relative mx-auto aspect-square w-full max-w-60 shrink-0">
      <svg viewBox="0 0 200 200" aria-hidden="true" className="block h-full w-full overflow-visible" fill="none">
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
          <span className="block font-display text-[4.5rem] leading-[0.85] font-bold tracking-[-0.04em]">{hours}</span>
          <span className="mt-2 block text-[15px] text-ink-soft">hours</span>
        </div>
      </div>
    </div>
  );
}

function FeaturedAchievement({ item, className }) {
  return (
    <article
      className={`reveal-scroll flex flex-col items-center gap-8 neon-card p-6 sm:flex-row sm:p-8 lg:gap-10 lg:p-10 ${className}`}
    >
      <HourDial hours={item.hours} />

      <div className="self-start sm:self-center">
        <p className="text-[15px] text-accent">{[item.kind, item.date].filter(Boolean).join(', ')}</p>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-3">
          <h3 className="font-display text-[clamp(1.8rem,3.2vw,2.5rem)] leading-none font-bold tracking-[-0.03em]">
            {item.title}
          </h3>
          {item.result && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-neon px-3 py-1 text-[14px] font-semibold text-night">
              <FiAward aria-hidden="true" /> {item.result}
            </span>
          )}
        </div>

        <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">{item.description}</p>

        {item.project && (
          <p className="mt-3 text-[15px]">
            Built: <span className="font-semibold">{item.project}</span>
          </p>
        )}

        {item.highlights?.length > 0 && (
          <ul className="mt-5 space-y-2">
            {item.highlights.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-[15px]">
                <FiCheck aria-hidden="true" className="mt-1 shrink-0 text-neon" />
                {point}
              </li>
            ))}
          </ul>
        )}

        {hasUrl(item.link) && (
          <Button href={item.link} variant="outline" className="mt-6">
            View certificate
            <FiArrowUpRight aria-hidden="true" />
          </Button>
        )}
      </div>
    </article>
  );
}

/** The featured certificate from the Certificates page, told through a line from the letter. */
function FeaturedLetter({ cert }) {
  const signedBy = cert.facts?.find((fact) => fact.label === 'Signed by')?.value;
  return (
    <article className="reveal-scroll flex flex-col justify-between gap-8 neon-card p-6 sm:p-8 lg:col-span-5 lg:p-10" style={{ '--d': 1 }}>
      <div>
        <p className="text-[15px] text-accent">{[cert.issuer, cert.date].filter(Boolean).join(', ')}</p>
        <h3 className="mt-2 font-display text-[1.6rem] leading-tight font-bold tracking-[-0.02em]">{cert.title}</h3>
        <blockquote className="mt-5 text-[17px] leading-relaxed text-ink-soft">“{cert.quote}”</blockquote>
      </div>
      {signedBy && <p className="text-[15px] font-semibold">{signedBy}</p>}
    </article>
  );
}

/** Home page "Achievements" section: the first achievement beside the featured certificate. */
export default function Achievements() {
  if (!achievements.length) return null;
  const [featured, ...others] = achievements;
  const letter = certificates.find((cert) => cert.featured && cert.quote);

  return (
    <section className="py-16 md:py-24" aria-labelledby="achievements">
      <SectionHeading
        id="achievements"
        eyebrow="03 / Milestones"
        className="reveal-scroll"
        aside={
          certificates.length > 0 && (
            <Link
              viewTransition
              to="/certificates"
              className="group inline-flex items-center gap-2 py-1 text-[15px] font-semibold text-accent hover:text-accent-dark"
            >
              View all {certificates.length} certificates
              <FiArrowRight className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          )
        }
      >
        Achievements
      </SectionHeading>

      <div className="mt-8 grid gap-5 md:mt-10 lg:grid-cols-12 lg:gap-6">
        <FeaturedAchievement item={featured} className={letter ? 'lg:col-span-7' : 'lg:col-span-12'} />
        {letter && <FeaturedLetter cert={letter} />}
      </div>

      {others.length > 0 && (
        <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:mt-6 lg:grid-cols-3 lg:gap-6">
          {others.map((item) => (
            <li key={item.title} className="reveal-scroll neon-card p-6">
              <p className="text-[15px] text-accent">{[item.kind, item.result, item.date].filter(Boolean).join(', ')}</p>
              <h3 className="mt-2 font-display text-[1.35rem] leading-tight font-bold">{item.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{item.description}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
