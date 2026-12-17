import { Fragment, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function Container({ className = '', children }) {
  return <div className={`mx-auto w-full max-w-336 px-5 md:px-10 ${className}`}>{children}</div>;
}

/** The lime slash from the </> logo, sized to the text around it. */
export function Slash({ className = 'bg-neon' }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block h-[0.82em] w-[0.14em] shrink-0 -skew-x-12 rounded-full ${className}`}
    />
  );
}

/** Oversized slashes fading out behind the top right of a page; decoration only. */
export function SlashField() {
  const bar = 'h-full -skew-x-12 bg-linear-to-b';
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 flex h-120 justify-end gap-5 overflow-hidden pr-[2vw] mask-[linear-gradient(to_bottom,#000,transparent)] md:h-160 md:gap-8"
    >
      <span className={`${bar} w-3 from-neon/16 to-neon/2 max-md:hidden`} />
      <span className={`${bar} w-8 from-neon/14 to-neon/2 md:w-14`} />
      <span className={`${bar} w-20 from-neon/12 to-neon/2 md:w-36`} />
      <span className={`${bar} -mr-24 w-32 from-neon/9 to-neon/2 md:w-72`} />
    </div>
  );
}

/** Short phrases separated by slashes: Ideas / Code / Impact. */
export function SlashList({ items, className = '', style }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-[0.5em] gap-y-1 ${className}`} style={style}>
      {items.map((item, i) => (
        <Fragment key={`${i}-${item}`}>
          {i > 0 && <Slash />}
          <span>{item}</span>
        </Fragment>
      ))}
    </p>
  );
}

const buttonBase =
  'group inline-flex items-center justify-center gap-2.5 rounded-full px-5 py-3 text-[15px] font-semibold sm:px-6 disabled:cursor-not-allowed disabled:opacity-70';

const buttonVariants = {
  solid: 'btn-sweep text-night hover:shadow-neon',
  outline: 'transition-colors duration-200 border border-line text-ink hover:border-accent hover:text-accent',
  // for use on lime panels
  dark: 'transition-colors duration-200 bg-night text-white hover:bg-[#242424] focus-visible:outline-night',
  darkOutline: 'transition-colors duration-200 border border-night/60 text-night hover:border-night hover:bg-night/10 focus-visible:outline-night',
};

/**
 * Renders a router Link (`to`), an anchor (`href`) or a button.
 * `data-magnetic` lets the cursor tug it a few pixels toward itself (see Cursor).
 */
export function Button({ to, href, variant = 'solid', className = '', children, ...rest }) {
  const classes = `${buttonBase} ${buttonVariants[variant]} ${className}`;
  if (to) {
    return (
      <Link viewTransition to={to} className={classes} data-magnetic {...rest}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} data-magnetic {...externalProps(href)} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button className={classes} data-magnetic {...rest}>
      {children}
    </button>
  );
}

/**
 * A figure like "10+" or "100%" that counts up from zero the first time it scrolls into view.
 * Screen readers get the final value straight away.
 */
export function CountUp({ value, className = '' }) {
  const ref = useRef(null);
  const parts = /^(\D*)(\d+)(.*)$/.exec(value);
  const [shown, setShown] = useState(() => (parts && !prefersReducedMotion() ? `${parts[1]}0${parts[3]}` : value));

  useEffect(() => {
    const match = /^(\D*)(\d+)(.*)$/.exec(value);
    if (!match || prefersReducedMotion() || !('IntersectionObserver' in window)) {
      setShown(value);
      return undefined;
    }
    const [, before, digits, after] = match;
    const target = Number(digits);
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min(1, (now - start) / 1500);
          const eased = t === 1 ? 1 : 1 - 2 ** (-10 * t);
          setShown(`${before}${Math.round(target * eased)}${after}`);
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      <span aria-hidden="true">{shown}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}

const istFormat = (seconds) =>
  new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: '2-digit',
    ...(seconds && { second: '2-digit' }),
    hour12: true,
  })
    .format(new Date())
    .toUpperCase();

/** The current hour in India (0–23). */
export function istHour() {
  return Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: 'numeric', hourCycle: 'h23' }).format(new Date()));
}

/** Current time in Greater Noida (IST); with `seconds` it ticks every second, otherwise every 30. */
export function LocalTime({ seconds = false, className = 'font-semibold text-ink' }) {
  const [time, setTime] = useState(() => istFormat(seconds));
  useEffect(() => {
    const id = setInterval(() => setTime(istFormat(seconds)), seconds ? 1000 : 30_000);
    return () => clearInterval(id);
  }, [seconds]);
  return <time className={`tabular-nums ${className}`}>{time}</time>;
}

/**
 * Writes how far an element has travelled through the viewport to its `--p` (0–1), with no
 * re-render: 0 when its top reaches `start` (a share of the viewport height), 1 when its bottom
 * reaches `end`. With reduced motion it's simply 1.
 */
export function useScrollProgress(ref, { start = 0.85, end = 0.4 } = {}) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (prefersReducedMotion()) {
      el.style.setProperty('--p', '1');
      return undefined;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const from = window.innerHeight * start;
      const to = window.innerHeight * end;
      const p = (from - box.top) / (box.height + from - to);
      el.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(4));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, [ref, start, end]);
}

/** True when a link has actually been filled in (not empty or a '#' placeholder). */
export function hasUrl(url) {
  return Boolean(url) && url !== '#';
}

/** An email address that wraps after the @ on narrow screens instead of mid-word. */
export function EmailText({ address }) {
  const [user, domain] = address.split('@');
  return (
    <>
      {user}@<wbr />
      {domain}
    </>
  );
}

/** Opens real external URLs in a new tab; local paths stay in place. */
export function externalProps(href) {
  return /^https?:\/\//.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}

/**
 * Social profile icons. One whose `href` is still empty shows as a plain icon,
 * and becomes a link as soon as its URL is added in portfolio.js.
 */
export function SocialIcons({ items, className = '' }) {
  const box = 'grid h-11 w-11 place-items-center rounded-full border border-rule text-[17px] text-ink';
  return (
    <ul className={`flex items-center gap-2.5 ${className}`}>
      {items.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          {hasUrl(href) ? (
            <a
              href={href}
              aria-label={label}
              title={label}
              className={`${box} transition-colors hover:border-neon hover:bg-neon hover:text-night`}
              {...externalProps(href)}
            >
              <Icon aria-hidden="true" />
            </a>
          ) : (
            <span role="img" aria-label={`${label} (link coming soon)`} title={label} className={box}>
              <Icon aria-hidden="true" />
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

export function PageHeading({ children, className = '', style }) {
  return (
    <h1
      className={`font-display text-[clamp(2.4rem,5.4vw,4.5rem)] leading-[1.02] font-bold tracking-[-0.03em] text-ink ${className}`}
      style={style}
    >
      {children}
    </h1>
  );
}

/** Section heading with an optional small label above it ("01 / Products") and a link or note on the right. */
export function SectionHeading({ id, children, aside, eyebrow, className = '' }) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-x-8 gap-y-3 ${className}`}>
      <div>
        {eyebrow && (
          <p className="mb-3 flex items-center gap-2.5 text-[13px] font-semibold tracking-[0.2em] text-accent uppercase">
            <Slash /> {eyebrow}
          </p>
        )}
        <h2
          id={id}
          className="font-display text-[clamp(1.85rem,3.6vw,2.9rem)] leading-[1.06] font-bold tracking-[-0.025em] text-ink"
        >
          {children}
        </h2>
      </div>
      {aside}
    </div>
  );
}

const SITE_NAME = 'Chandra Prakash Singh';
const DEFAULT_DESCRIPTION =
  'Chandra Prakash Singh — Software Engineer & Web Enthusiast from Greater Noida, India. Building modern, scalable and user-friendly web applications.';

/** Sets the tab title and meta description for the current page. */
export function usePageTitle(title, description = DEFAULT_DESCRIPTION) {
  useEffect(() => {
    document.title = title ? `${title} — ${SITE_NAME}` : `${SITE_NAME} — Software Engineer`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [title, description]);
}
