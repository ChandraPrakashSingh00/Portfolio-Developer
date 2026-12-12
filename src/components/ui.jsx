import { Fragment, useEffect } from 'react';
import { Link } from 'react-router-dom';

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
        <Fragment key={item}>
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

/** Renders a router Link (`to`), an anchor (`href`) or a button. */
export function Button({ to, href, variant = 'solid', className = '', children, ...rest }) {
  const classes = `${buttonBase} ${buttonVariants[variant]} ${className}`;
  if (to) {
    return (
      <Link viewTransition to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} {...externalProps(href)} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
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

/** Section heading with an optional link or note on the right. */
export function SectionHeading({ id, children, aside, className = '' }) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-x-8 gap-y-3 ${className}`}>
      <h2
        id={id}
        className="font-display text-[clamp(1.85rem,3.6vw,2.9rem)] leading-[1.06] font-bold tracking-[-0.025em] text-ink"
      >
        {children}
      </h2>
      {aside}
    </div>
  );
}

const SITE_NAME = 'Chandra Prakash Singh';
const DEFAULT_DESCRIPTION =
  'Chandra Prakash Singh — Software Developer & Web Enthusiast from Greater Noida, India. Building modern, scalable and user-friendly web applications.';

/** Sets the tab title and meta description for the current page. */
export function usePageTitle(title, description = DEFAULT_DESCRIPTION) {
  useEffect(() => {
    document.title = title ? `${title} — ${SITE_NAME}` : `${SITE_NAME} — Software Developer`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [title, description]);
}
