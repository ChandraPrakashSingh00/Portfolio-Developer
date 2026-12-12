import { FaGithub } from 'react-icons/fa6';
import { FiArrowUpRight } from 'react-icons/fi';
import { externalProps, hasUrl } from './ui';

/** Round icon button; sits above stretched card links. */
function IconLink({ href, label, children }) {
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      className="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line bg-paper text-[17px] text-ink transition-colors hover:border-neon hover:bg-neon hover:text-night"
      {...externalProps(href)}
    >
      {children}
    </a>
  );
}

/** GitHub and live-site icon links for a project; empty ones are left out. */
export function ProjectLinks({ project, live = true }) {
  return (
    <>
      {hasUrl(project.githubUrl) && (
        <IconLink href={project.githubUrl} label={`${project.title} source code on GitHub`}>
          <FaGithub aria-hidden="true" />
        </IconLink>
      )}
      {live && hasUrl(project.liveUrl) && (
        <IconLink href={project.liveUrl} label={`Live demo of ${project.title}`}>
          <FiArrowUpRight aria-hidden="true" />
        </IconLink>
      )}
    </>
  );
}
