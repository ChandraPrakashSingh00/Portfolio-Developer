import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiArrowUpRight, FiCheck, FiMail } from 'react-icons/fi';
import { Button, useScrollProgress } from './ui';
import { profile, skillGroups, workProcess } from '../data/portfolio';

const skillsByName = new Map(skillGroups.flatMap((group) => group.skills).map((skill) => [skill.name, skill]));

/** The skills named in `names`, as round brand icons; names that aren't in skillGroups are skipped. */
export function TechIcons({ names, label = 'Technologies', className = '' }) {
  const items = names.map((name) => skillsByName.get(name)).filter(Boolean);
  return (
    <ul aria-label={label} className={`flex -space-x-2 ${className}`}>
      {items.map(({ name, icon: Icon, color }) => (
        <li
          key={name}
          title={name}
          className="grid h-10 w-10 place-items-center rounded-full border border-neon/30 bg-paper-light text-[17px]"
          style={{ color: color ?? 'var(--color-ink)' }}
        >
          <Icon aria-hidden="true" />
          <span className="sr-only">{name}</span>
        </li>
      ))}
    </ul>
  );
}

/** The same skills as labelled chips. */
export function TechChips({ names, className = '' }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {names.map((name) => {
        const skill = skillsByName.get(name);
        const Icon = skill?.icon;
        return (
          <li
            key={name}
            className="inline-flex items-center gap-2 rounded-full border border-rule bg-paper-light px-3.5 py-1.5 text-[14px]"
          >
            {Icon && <Icon aria-hidden="true" style={{ color: skill.color ?? 'var(--color-ink)' }} />}
            {name}
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Discover → Design → Build → Launch. On wide screens a line runs through the step numbers and
 * fills lime as the steps scroll up; each number lights up as the fill reaches it.
 */
export function ProcessSteps({ className = '' }) {
  const ref = useRef(null);
  useScrollProgress(ref, { start: 0.9, end: 0.65 });
  return (
    <ol ref={ref} className={`relative grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 ${className}`}>
      <span aria-hidden="true" className="absolute top-7 right-0 left-0 hidden h-px bg-rule lg:block" />
      <span
        aria-hidden="true"
        className="absolute top-7 right-0 left-0 hidden h-0.5 -translate-y-1/4 origin-left bg-neon shadow-[0_0_14px_var(--color-neon)] lg:block"
        style={{ scale: 'var(--p, 1) 1' }}
      />
      {workProcess.map((step, i) => (
        <li key={step.title} className="reveal-scroll relative" style={{ '--d': i, '--i': i }}>
          <span className="process-dot relative grid h-14 w-14 place-items-center rounded-full border border-neon/50 font-display text-[18px] font-bold tabular-nums">
            0{i + 1}
          </span>
          <h3 className="mt-5 font-display text-[1.6rem] leading-tight font-bold tracking-[-0.025em]">{step.title}</h3>
          <p className="mt-2 max-w-[34ch] text-[16px] leading-relaxed text-ink-soft">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}

/** A service on the Services page; the title link stretches over the card. */
export function ServiceCard({ service, index, className = '', style }) {
  const Icon = service.icon;
  return (
    <article
      data-cursor="Explore"
      className={`group relative flex flex-col neon-card p-6 transition-[border-color,box-shadow] duration-300 hover:border-accent/60 hover:shadow-lift has-[.card-link:focus-visible]:outline-2 has-[.card-link:focus-visible]:outline-offset-4 has-[.card-link:focus-visible]:outline-accent sm:p-8 ${className}`}
      style={style}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-neon text-[24px] text-night shadow-neon transition-transform duration-500 group-hover:-rotate-12 motion-reduce:transition-none motion-reduce:group-hover:rotate-0">
          <Icon aria-hidden="true" />
        </span>
        <span aria-hidden="true" className="font-display text-[15px] font-bold text-muted tabular-nums">
          /0{index + 1}
        </span>
      </div>

      <h2 className="mt-7 font-display text-[clamp(1.6rem,2.4vw,2.05rem)] leading-tight font-bold tracking-[-0.025em] transition-colors duration-200 group-hover:text-accent">
        <Link
          viewTransition
          to={`/services/${service.slug}`}
          className="card-link after:absolute after:inset-0 after:z-1 focus-visible:outline-none"
        >
          {service.title}
        </Link>
      </h2>
      <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">{service.summary}</p>

      <ul className="mt-5 space-y-2">
        {service.deliverables.slice(0, 3).map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-[15px]">
            <FiCheck aria-hidden="true" className="mt-1 shrink-0 text-accent" />
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex items-end justify-between gap-4 pt-8">
        <TechIcons names={service.tech.slice(0, 5)} />
        <span
          aria-hidden="true"
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line text-[20px] transition-[rotate,border-color,background-color,color] duration-300 group-hover:rotate-45 group-hover:border-neon group-hover:bg-neon group-hover:text-night motion-reduce:group-hover:rotate-0"
        >
          <FiArrowUpRight />
        </span>
      </div>
    </article>
  );
}

/** A lime card that sits in a grid of cards and invites a project of your own. */
export function CustomProjectCard({ title = 'Something else in mind?', to = '/contact', className = '', style }) {
  return (
    <Link
      viewTransition
      to={to}
      className={`group relative flex min-h-72 flex-col justify-between overflow-hidden rounded-panel bg-neon p-6 text-night sm:p-8 ${className}`}
      style={style}
    >
      <div aria-hidden="true" className="absolute -inset-y-6 right-[8%] flex gap-4">
        <span className="w-16 -skew-x-12 rounded-[22px] bg-night/8" />
        <span className="w-7 -skew-x-12 rounded-[22px] bg-night/8" />
      </div>
      <p className="relative text-[13px] font-semibold tracking-[0.2em] uppercase opacity-70">Custom project</p>
      <div className="relative">
        <p className="font-display text-[clamp(1.7rem,2.6vw,2.3rem)] leading-[1.05] font-bold tracking-[-0.03em]">
          {title}
        </p>
        <p className="mt-3 max-w-[36ch] text-[15px] leading-relaxed font-medium opacity-80">
          Tell me what you want to build and we&apos;ll work out the best way to make it.
        </p>
        <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-night px-5 py-3 text-[15px] font-semibold text-white">
          Let&apos;s talk
          <FiArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

/** The lime "Let's build it together" panel that closes a page. */
export function CtaPanel({
  title = 'Have a project in mind? Let’s build it together.',
  text = 'Whether it’s a new product, a website for your business or an opportunity to collaborate, I’d love to hear about it.',
  to = '/contact',
  className = '',
}) {
  return (
    <section
      className={`reveal-scroll relative overflow-hidden rounded-panel bg-neon px-6 py-12 text-night sm:px-10 md:px-14 md:py-20 ${className}`}
      aria-labelledby="cta-heading"
    >
      {/* oversized slashes cut into the panel's right edge */}
      <div aria-hidden="true" className="absolute -inset-y-6 right-[4%] hidden gap-6 lg:flex">
        <span className="w-28 -skew-x-12 rounded-[28px] bg-night/10" />
        <span className="w-14 -skew-x-12 rounded-[28px] bg-night/10" />
        <span className="w-6 -skew-x-12 rounded-full bg-night/10" />
      </div>

      <div className="relative max-w-3xl">
        <h2
          id="cta-heading"
          className="font-display text-[clamp(2rem,5vw,3.9rem)] leading-[1.02] font-bold tracking-[-0.035em]"
        >
          {title}
        </h2>
        <p className="mt-5 max-w-[52ch] text-[17px] leading-relaxed font-medium">{text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button to={to} variant="dark">
            Let&apos;s Talk
            <FiArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
          </Button>
          <Button href={`mailto:${profile.email}`} variant="darkOutline">
            <FiMail aria-hidden="true" /> Email Me
          </Button>
        </div>
      </div>
    </section>
  );
}
