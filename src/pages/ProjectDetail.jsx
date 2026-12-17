import { Link, useParams } from 'react-router-dom';
import { FaGithub } from 'react-icons/fa6';
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiCheck } from 'react-icons/fi';
import { Button, Container, PageHeading, hasUrl, usePageTitle } from '../components/ui';
import BrowserFrame from '../components/BrowserFrame';
import ProjectPreview from '../components/ProjectPreview';
import { projects } from '../data/portfolio';
import NotFound from './NotFound';

/** Previous / next case study. */
function ProjectPager({ index }) {
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const card =
    'group flex items-center gap-5 neon-card p-6 transition-[border-color,box-shadow] duration-300 hover:border-accent/60 hover:shadow-lift sm:p-8';
  const title =
    'mt-1 block font-display text-[1.5rem] leading-tight font-bold tracking-[-0.02em] transition-colors group-hover:text-accent';

  return (
    <nav aria-label="More products" className="reveal-scroll mt-16 grid gap-5 sm:grid-cols-2 md:mt-24">
      <Link viewTransition to={`/products/${prev.slug}`} className={card}>
        <FiArrowLeft aria-hidden="true" className="shrink-0 text-[22px] text-accent" />
        <span>
          <span className="text-[15px] text-muted">Previous</span>
          <span className={title}>{prev.title}</span>
        </span>
      </Link>
      <Link viewTransition to={`/products/${next.slug}`} className={`${card} justify-end text-right`}>
        <span>
          <span className="text-[15px] text-muted">Next</span>
          <span className={title}>{next.title}</span>
        </span>
        <FiArrowRight aria-hidden="true" className="shrink-0 text-[22px] text-accent" />
      </Link>
    </nav>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  usePageTitle(project?.title ?? 'Product not found', project?.description);

  if (!project) return <NotFound />;

  const hasLive = hasUrl(project.liveUrl);
  const hasCode = hasUrl(project.githubUrl);

  return (
    <Container>
      <article className="pt-8 pb-12 md:pt-12">
        <Link
          viewTransition
          to="/products"
          className="reveal group inline-flex items-center gap-2 text-[15px] font-semibold text-accent hover:text-accent-dark"
        >
          <FiArrowLeft aria-hidden="true" className="transition-transform group-hover:-translate-x-0.5" /> Back to
          Products
        </Link>

        <div className="reveal mt-6 flex flex-wrap items-end justify-between gap-x-10 gap-y-6" style={{ '--d': 1 }}>
          <div>
            <PageHeading>{project.title}</PageHeading>
            <p className="mt-3 text-[17px] text-accent md:text-[19px]">{project.category}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {hasLive && (
              <Button href={project.liveUrl}>
                Live Demo <FiArrowUpRight aria-hidden="true" />
              </Button>
            )}
            {hasCode && (
              <Button href={project.githubUrl} variant={hasLive ? 'outline' : 'solid'}>
                <FaGithub aria-hidden="true" /> GitHub
              </Button>
            )}
            {!hasLive && !hasCode && (
              <Button to="/contact">
                Discuss a Similar Product <FiArrowRight aria-hidden="true" />
              </Button>
            )}
          </div>
        </div>

        <div className="reveal mt-10" style={{ '--d': 2 }}>
          <BrowserFrame className="rounded-panel">
            <ProjectPreview project={project} />
          </BrowserFrame>
        </div>

        <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
          <div>
            <p className="max-w-[65ch] text-[17px] leading-[1.75] text-ink-soft md:text-[18px]">{project.description}</p>

            <h2 className="mt-10 font-display text-[1.35rem] font-bold tracking-[-0.01em]">Tech stack</h2>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {project.stack.map((tech) => (
                <li key={tech} className="rounded-full border border-rule bg-paper-light px-4 py-2 text-[15px]">
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-[1.35rem] font-bold tracking-[-0.01em]">What it does</h2>
            <ul className="mt-4 divide-y divide-rule border-y border-rule">
              {project.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 py-3.5 text-[16px] leading-snug">
                  <FiCheck aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ProjectPager index={index} />
      </article>
    </Container>
  );
}
