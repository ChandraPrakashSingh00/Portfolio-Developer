import { Link } from 'react-router-dom';
import { FiArrowRight, FiArrowUpRight, FiCheck } from 'react-icons/fi';
import { Button, SlashList, hasUrl } from './ui';
import { ProjectLinks } from './projectUi';
import ProjectPreview from './ProjectPreview';

/** A full-width panel for the Products page: the write-up beside a screenshot that runs off its edge. */
export default function ProjectPanel({ project, className = '' }) {
  const detailPath = `/products/${project.slug}`;

  return (
    <article
      className={`group grid overflow-hidden neon-card shadow-[0_-18px_40px_-10px_#080808] lg:grid-cols-[1fr_1.25fr] ${className}`}
    >
      <div className="order-2 flex flex-col p-5 sm:p-8 lg:order-1 lg:py-11 lg:pr-10 lg:pl-11">
        <p className="text-[15px] text-accent">{project.category}</p>
        <h2 className="mt-2 font-display text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.04] font-bold tracking-[-0.03em]">
          <Link viewTransition to={detailPath} className="transition-colors duration-200 hover:text-accent">
            {project.title}
          </Link>
        </h2>
        <p className="mt-4 text-[16px] leading-relaxed text-ink-soft">{project.summary}</p>

        <ul className="mt-5 space-y-2">
          {project.features.slice(0, 3).map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-[15px]">
              <FiCheck aria-hidden="true" className="mt-1 shrink-0 text-accent" />
              {feature}
            </li>
          ))}
        </ul>

        <SlashList items={project.tags} className="mt-6 text-[14px] text-muted" />

        <div className="mt-8 flex flex-wrap items-center gap-3 lg:mt-auto lg:pt-8">
          <Button to={detailPath}>
            View case study
            <FiArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
          </Button>
          {hasUrl(project.liveUrl) && (
            <Button href={project.liveUrl} variant="outline">
              Live site <FiArrowUpRight aria-hidden="true" />
            </Button>
          )}
          <ProjectLinks project={project} live={false} />
        </div>
      </div>

      <Link
        viewTransition
        to={detailPath}
        tabIndex={-1}
        aria-hidden="true"
        data-cursor="View"
        className="order-1 block overflow-hidden max-lg:border-b max-lg:border-rule lg:order-2 lg:pt-11"
      >
        <ProjectPreview
          project={project}
          className="transition-transform duration-500 ease-out lg:aspect-auto lg:h-full lg:min-h-110 lg:rounded-tl-2xl lg:border-t lg:border-l lg:border-rule lg:group-hover:-translate-x-1.5 motion-reduce:transition-none motion-reduce:lg:group-hover:translate-x-0"
        />
      </Link>
    </article>
  );
}
