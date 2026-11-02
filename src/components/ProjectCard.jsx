import { Link } from 'react-router-dom';
import { FaGithub } from 'react-icons/fa6';
import { FiArrowRight, FiExternalLink } from 'react-icons/fi';
import { hasUrl } from './ui';
import { IconLink, ProjectPlate, projectNumber } from './projectUi';

const cardBase =
  'group relative border border-rule bg-paper-light transition duration-300 hover:border-ink/40 hover:shadow-[0_24px_48px_-30px_rgba(0,0,0,0.5)] has-[.card-link:focus-visible]:outline-2 has-[.card-link:focus-visible]:outline-offset-4 has-[.card-link:focus-visible]:outline-accent motion-reduce:transition-none';

// The title link stretches over the whole card, so clicking anywhere opens the case study.
const stretchedLink = 'card-link after:absolute after:inset-0 focus-visible:outline-none';

/** The "lead story" card: big screenshot on top, write-up below. */
export default function ProjectCard({ project, index = 0, headingLevel = 'h2', className = '', style }) {
  const Heading = headingLevel;

  return (
    <article className={`${cardBase} flex h-full flex-col hover:-translate-y-1 ${className}`} style={style}>
      <ProjectPlate project={project} size="md" className="border-b border-rule" />

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <p className="flex items-center gap-3 text-[10.5px] font-bold uppercase tracking-[0.18em]">
          <span className="text-muted">No. {projectNumber(index)}</span>
          <span aria-hidden="true" className="h-px w-6 bg-rule" />
          <span className="text-accent">{project.category}</span>
        </p>

        <Heading className="mt-3 font-display text-[clamp(1.85rem,2.8vw,2.4rem)] leading-[1.06] text-ink transition-colors duration-200 group-hover:text-accent">
          <Link to={`/projects/${project.slug}`} className={stretchedLink}>
            {project.title}
          </Link>
        </Heading>

        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-soft">{project.summary}</p>

        <p className="mt-5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted">
          <span className="sr-only">Built with: </span>
          {project.tags.join('  ·  ')}
        </p>

        <div className="mt-5 flex items-center justify-between gap-4 border-t border-rule pt-4">
          <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-ink transition-colors group-hover:text-accent">
            Read case study
            <FiArrowRight
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
            />
          </span>
          <div className="flex items-center gap-2">
            {hasUrl(project.githubUrl) && (
              <IconLink href={project.githubUrl} label={`${project.title} source code on GitHub`}>
                <FaGithub />
              </IconLink>
            )}
            {hasUrl(project.liveUrl) && (
              <IconLink href={project.liveUrl} label={`Live demo of ${project.title}`}>
                <FiExternalLink />
              </IconLink>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

/** A compact "headline" card: thumbnail beside the title, for the sidebar next to the lead. */
export function ProjectMini({ project, index = 0, headingLevel = 'h3', className = '', style }) {
  const Heading = headingLevel;

  return (
    <article className={`${cardBase} flex h-full items-stretch gap-4 p-2.5 sm:gap-5 ${className}`} style={style}>
      <ProjectPlate project={project} size="sm" className="flex w-[42%] shrink-0 items-center sm:w-[44%]" />

      <div className="flex min-w-0 flex-1 flex-col justify-center py-1.5 pr-2">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent">
          <span className="text-muted">{projectNumber(index)} · </span>
          {project.category}
        </p>
        <Heading className="mt-1.5 font-display text-[1.3rem] leading-[1.1] text-ink transition-colors duration-200 group-hover:text-accent sm:text-[1.45rem]">
          <Link to={`/projects/${project.slug}`} className={stretchedLink}>
            {project.title}
          </Link>
        </Heading>
        <p className="mt-1.5 hidden text-[13px] leading-snug text-ink-soft sm:line-clamp-2">
          {project.summary}
        </p>
        <span className="mt-2.5 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-ink transition-colors group-hover:text-accent">
          Case study
          <FiArrowRight
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
          />
        </span>
      </div>
    </article>
  );
}
