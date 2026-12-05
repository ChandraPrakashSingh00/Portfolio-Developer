import BrowserFrame from './BrowserFrame';
import ProjectPreview from './ProjectPreview';
import { externalProps } from './ui';

export const projectNumber = (index) => String(index + 1).padStart(2, '0');

const platePadding = {
  sm: 'p-2 sm:p-2.5',
  md: 'p-5 sm:p-7',
  lg: 'p-5 sm:p-8 lg:p-10',
};

/**
 * The screenshot, shown whole in a browser window, on a lightly tinted dotted plate.
 * The tint is kept faint so every project reads as one set; it adapts to the theme.
 */
export function ProjectPlate({ project, size = 'md', className = '' }) {
  return (
    <div
      style={{ '--tint': project.tint ?? '#b8ff00' }}
      className={`relative overflow-hidden bg-[color-mix(in_oklab,var(--tint)_var(--tint-strength),var(--color-paper-dark))] ${platePadding[size]} ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(color-mix(in_oklab,var(--color-ink)_14%,transparent)_1px,transparent_1px)] bg-size-[14px_14px] opacity-70"
      />
      <BrowserFrame
        compact={size === 'sm'}
        className="relative w-full rounded-md transition-transform duration-500 ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none"
      >
        <ProjectPreview project={project} />
      </BrowserFrame>
    </div>
  );
}

/** Square icon button for GitHub / live links; sits above stretched card links. */
export function IconLink({ href, label, children }) {
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      className="relative z-10 grid h-9 w-9 place-items-center border border-rule bg-paper-light text-[15px] text-ink transition hover:border-accent hover:text-accent hover:shadow-neon"
      {...externalProps(href)}
    >
      {children}
    </a>
  );
}
