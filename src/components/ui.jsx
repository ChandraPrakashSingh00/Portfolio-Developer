import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export function Container({ className = '', children }) {
  return <div className={`mx-auto w-full max-w-295 px-5 md:px-10 ${className}`}>{children}</div>;
}

export function SectionLabel({ children, className = '', style }) {
  return (
    <p
      className={`flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-accent ${className}`}
      style={style}
    >
      <span aria-hidden="true" className="h-0.5 w-5 bg-accent shadow-[0_0_8px_var(--color-accent)]" />
      {children}
    </p>
  );
}

const buttonBase =
  'group inline-flex items-center justify-center gap-2.5 px-5 py-2.5 text-[13px] font-semibold tracking-wide transition-[background-color,border-color,color,box-shadow] duration-200 disabled:cursor-not-allowed disabled:opacity-70';

const buttonVariants = {
  solid: 'bg-neon text-night hover:bg-neon-soft hover:shadow-neon',
  outline: 'border border-ink/70 text-ink hover:border-accent hover:text-accent hover:shadow-neon',
};

/** Renders a router Link (`to`), an anchor (`href`) or a button. */
export function Button({ to, href, variant = 'solid', className = '', children, ...rest }) {
  const classes = `${buttonBase} ${buttonVariants[variant]} ${className}`;
  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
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

/** Opens real external URLs in a new tab; local paths stay in place. */
export function externalProps(href) {
  return /^https?:\/\//.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}

/**
 * Social profile icons. One whose `href` is still empty shows as a plain icon,
 * and becomes a link as soon as its URL is added in portfolio.js.
 */
export function SocialIcons({ items, boxed = false, className = '' }) {
  const box = boxed ? 'grid h-10 w-10 place-items-center border border-rule' : 'block';
  return (
    <ul className={`flex items-center ${className}`}>
      {items.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          {hasUrl(href) ? (
            <a
              href={href}
              aria-label={label}
              title={label}
              className={`${box} text-ink transition-colors hover:text-accent ${boxed ? 'hover:border-ink' : ''}`}
              {...externalProps(href)}
            >
              <Icon aria-hidden="true" />
            </a>
          ) : (
            <span role="img" aria-label={`${label} (link coming soon)`} title={label} className={`${box} text-ink`}>
              <Icon aria-hidden="true" />
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

export function HandNote({ className = '', style, children }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none font-hand leading-[1.05] text-accent neon-text ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}

const headingSizes = {
  lg: 'text-[clamp(2.5rem,5.2vw,3.9rem)]',
  md: 'text-[clamp(2.2rem,3.8vw,3.1rem)]',
};

export function PageHeading({ children, size = 'lg', className = '', style }) {
  return (
    <h1
      className={`font-display ${headingSizes[size]} leading-[1.04] tracking-[-0.01em] text-ink ${className}`}
      style={style}
    >
      {children}
    </h1>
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
