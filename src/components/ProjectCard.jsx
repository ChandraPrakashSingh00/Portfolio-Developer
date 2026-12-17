import { Link } from 'react-router-dom';
import { ProjectLinks } from './projectUi';
import ProjectPreview from './ProjectPreview';

/**
 * Write-up first, with the screenshot rising out of the card's bottom edge. The title link
 * stretches over the whole card, so clicking anywhere opens the case study.
 */
export default function ProjectCard({ project, headingLevel: Heading = 'h3', className = '', style }) {
  return (
    <article
      className={`group flex flex-col overflow-hidden neon-card px-5 pt-5 transition-[border-color,box-shadow] duration-300 hover:border-accent/60 hover:shadow-lift has-[.card-link:focus-visible]:outline-2 has-[.card-link:focus-visible]:outline-offset-4 has-[.card-link:focus-visible]:outline-accent sm:px-8 sm:pt-8 ${className}`}
      style={style}
      data-cursor="View"
    >
      <div className="flex items-start justify-between gap-5">
        <div>
          <Heading className="font-display text-[1.7rem] leading-tight font-bold tracking-[-0.025em] transition-colors duration-200 group-hover:text-accent sm:text-[2.1rem]">
            <Link
              viewTransition
              to={`/products/${project.slug}`}
              className="card-link after:absolute after:inset-0 after:z-1 focus-visible:outline-none"
            >
              {project.title}
            </Link>
          </Heading>
          <p className="mt-1 text-[15px] text-accent">{project.category}</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <ProjectLinks project={project} />
        </div>
      </div>

      <p className="mt-4 mb-7 max-w-[56ch] text-[16px] leading-relaxed text-ink-soft">{project.summary}</p>

      <div className="mt-auto h-[clamp(11rem,46vw,17rem)] lg:h-[clamp(13rem,20vw,17.5rem)]">
        <ProjectPreview
          project={project}
          className="h-[calc(100%+0.75rem)] rounded-t-xl border border-b-0 border-rule transition-transform duration-500 ease-out group-hover:-translate-y-3 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 sm:rounded-t-2xl"
        />
      </div>
    </article>
  );
}
