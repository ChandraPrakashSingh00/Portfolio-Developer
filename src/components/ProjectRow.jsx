import { Link } from 'react-router-dom';
import { FaGithub } from 'react-icons/fa6';
import { FiArrowRight, FiArrowUpRight, FiCheck } from 'react-icons/fi';
import { Button, hasUrl } from './ui';
import { IconLink, ProjectPlate, projectNumber } from './projectUi';

/**
 * One project per row on the Projects page: a large screenshot beside the write-up,
 * alternating sides from row to row like a magazine spread.
 */
export default function ProjectRow({ project, index = 0, className = '', style }) {
  const detailPath = `/projects/${project.slug}`;
  const reverse = index % 2 === 1;

  return (
    <article className={`group grid items-center gap-8 md:grid-cols-12 md:gap-10 lg:gap-14 ${className}`} style={style}>
      <Link
        to={detailPath}
        tabIndex={-1}
        aria-hidden="true"
        className={`block md:col-span-7 ${reverse ? 'md:order-2' : ''}`}
      >
        <ProjectPlate
          project={project}
          size="lg"
          className="border border-rule transition-shadow duration-300 group-hover:shadow-[0_28px_56px_-34px_rgba(0,0,0,0.55)]"
        />
      </Link>

      <div className="md:col-span-5">
        <div className="flex items-center gap-4">
          <span
            aria-hidden="true"
            className="font-display text-[2.75rem] leading-none text-transparent [-webkit-text-stroke:1px_var(--color-ink)] opacity-60"
          >
            {projectNumber(index)}
          </span>
          <span aria-hidden="true" className="h-px flex-1 bg-rule" />
          <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-accent">{project.category}</span>
        </div>

        <h2 className="mt-5 font-display text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.05] text-ink">
          <Link to={detailPath} className="transition-colors duration-200 hover:text-accent">
            {project.title}
          </Link>
        </h2>

        <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">{project.summary}</p>

        <ul className="mt-5 space-y-2">
          {project.features.slice(0, 3).map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-[14px] text-ink">
              <FiCheck aria-hidden="true" className="mt-1 shrink-0 text-accent" />
              {feature}
            </li>
          ))}
        </ul>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
          {project.tags.map((tag) => (
            <li key={tag} className="border border-rule bg-paper-light px-2.5 py-1 text-[11.5px] text-ink-soft">
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Button to={detailPath}>
            View case study
            <FiArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
          </Button>
          {hasUrl(project.liveUrl) && (
            <Button href={project.liveUrl} variant="outline">
              Live site <FiArrowUpRight aria-hidden="true" />
            </Button>
          )}
          {hasUrl(project.githubUrl) && (
            <IconLink href={project.githubUrl} label={`${project.title} source code on GitHub`}>
              <FaGithub />
            </IconLink>
          )}
        </div>
      </div>
    </article>
  );
}
