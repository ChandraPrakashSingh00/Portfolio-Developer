import { Link } from 'react-router-dom';
import { SlashList } from './ui';
import { ProjectLinks } from './projectUi';
import ProjectPreview from './ProjectPreview';

/**
 * The whole screenshot on top, the write-up under it. The title link stretches over the
 * card, so clicking anywhere opens the case study.
 */
export default function ProjectCard({ project, headingLevel: Heading = 'h3', className = '', style }) {
  return (
    <article
      className={`group flex flex-col overflow-hidden neon-card p-3 transition-[border-color,box-shadow] duration-300 hover:border-accent/60 hover:shadow-lift has-[.card-link:focus-visible]:outline-2 has-[.card-link:focus-visible]:outline-offset-4 has-[.card-link:focus-visible]:outline-accent sm:p-4 ${className}`}
      style={style}
      data-cursor="View"
    >
      <div className="overflow-hidden rounded-xl border border-rule">
        <ProjectPreview
          project={project}
          className="transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>

      <div className="flex grow flex-col px-2 pt-5 pb-3 sm:px-3 sm:pt-6">
        <div className="flex items-start justify-between gap-5">
          <div>
            <p className="text-[15px] text-accent">{project.category}</p>
            <Heading className="mt-1 font-display text-[1.6rem] leading-tight font-bold tracking-[-0.025em] transition-colors duration-200 group-hover:text-accent lg:text-[1.9rem]">
              <Link
                viewTransition
                to={`/products/${project.slug}`}
                className="card-link after:absolute after:inset-0 after:z-1 focus-visible:outline-none"
              >
                {project.title}
              </Link>
            </Heading>
          </div>
          <div className="flex shrink-0 gap-2">
            <ProjectLinks project={project} />
          </div>
        </div>

        <p className="mt-3 mb-6 max-w-[56ch] text-[16px] leading-relaxed text-ink-soft">{project.summary}</p>

        <SlashList items={project.tags} className="mt-auto border-t border-rule pt-4 text-[14px] text-muted" />
      </div>
    </article>
  );
}
