import { Link, useParams } from 'react-router-dom';
import { FaCircleCheck } from 'react-icons/fa6';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { Button, Container, PageHeading, SectionLabel, hasUrl, usePageTitle } from '../components/ui';
import BrowserFrame from '../components/BrowserFrame';
import ProjectPreview from '../components/ProjectPreview';
import { projects } from '../data/portfolio';
import NotFound from './NotFound';

function ProjectPager({ index }) {
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <nav aria-label="More projects" className="mt-16 grid gap-4 border-t border-ink/80 pt-6 sm:grid-cols-2 md:mt-20">
      <Link to={`/projects/${prev.slug}`} className="group block py-2">
        <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-muted">
          <FiArrowLeft className="transition-transform group-hover:-translate-x-0.5" aria-hidden="true" /> Previous
        </span>
        <span className="mt-2 block font-display text-2xl leading-tight transition-colors group-hover:text-accent">
          {prev.title}
        </span>
      </Link>
      <Link to={`/projects/${next.slug}`} className="group block py-2 sm:text-right">
        <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-muted sm:justify-end">
          Next <FiArrowRight className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
        <span className="mt-2 block font-display text-2xl leading-tight transition-colors group-hover:text-accent">
          {next.title}
        </span>
      </Link>
    </nav>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  usePageTitle(project?.title ?? 'Project not found', project?.description);

  if (!project) return <NotFound />;

  const hasLive = hasUrl(project.liveUrl);
  const hasCode = hasUrl(project.githubUrl);

  return (
    <Container>
      <section className="py-10 md:py-14">
        <Link
          to="/projects"
          className="reveal group inline-flex items-center gap-2 text-[12px] font-semibold text-accent hover:text-accent-dark"
        >
          <FiArrowLeft className="transition-transform group-hover:-translate-x-0.5" /> Back to Projects
        </Link>

        <div className="mt-6 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <SectionLabel className="reveal" style={{ '--d': 1 }}>
              Featured Project
            </SectionLabel>
            <PageHeading size="md" className="reveal mt-4 max-w-md" style={{ '--d': 1 }}>
              {project.title}
            </PageHeading>
            <p className="reveal mt-4 text-[14px] font-semibold text-ink" style={{ '--d': 2 }}>
              Built with {project.tags.join(', ')}
            </p>
            <p className="reveal mt-5 max-w-md text-[15px] leading-relaxed text-ink-soft" style={{ '--d': 2 }}>
              {project.description}
            </p>

            <ul className="reveal mt-7 space-y-3" style={{ '--d': 3 }}>
              {project.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-[14px]">
                  <FaCircleCheck className="shrink-0 text-[15px] text-accent" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>

            <div className="reveal mt-9 flex flex-wrap gap-4" style={{ '--d': 4 }}>
              {hasLive && (
                <Button href={project.liveUrl}>
                  Live Demo <FiArrowRight className="transition-transform group-hover:translate-x-0.5" />
                </Button>
              )}
              {hasCode && (
                <Button href={project.githubUrl} variant={hasLive ? 'outline' : 'solid'}>
                  GitHub <FiArrowRight className="transition-transform group-hover:translate-x-0.5" />
                </Button>
              )}
              {!hasLive && !hasCode && (
                <Button to="/contact">
                  Discuss a Similar Project <FiArrowRight className="transition-transform group-hover:translate-x-0.5" />
                </Button>
              )}
            </div>
          </div>

          <div className="reveal" style={{ '--d': 2 }}>
            <BrowserFrame className="rounded-md">
              <ProjectPreview project={project} />
            </BrowserFrame>

            <h2 className="mt-10 text-lg font-bold">Tech Stack</h2>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {project.stack.map((tech) => (
                <li key={tech} className="border border-rule bg-paper-light px-3.5 py-1.5 text-[12px] text-ink-soft">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ProjectPager index={index} />
      </section>
    </Container>
  );
}
