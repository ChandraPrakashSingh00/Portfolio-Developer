import { Container, HandNote, PageHeading, SectionLabel, usePageTitle } from '../components/ui';
import ProjectRow from '../components/ProjectRow';
import { projects } from '../data/portfolio';

export default function Projects() {
  usePageTitle(
    'Projects',
    'Featured projects by Chandra Prakash Singh — HSRIF, a heat stress risk forecast for Delhi; BlueMart, a multi-category e-commerce platform; Shelf UI, an open-source React component library; Menuo, digital menus for restaurants; and the Alfacure Lifescience website.',
  );

  return (
    <Container>
      <section className="py-10 md:py-14">
        <div className="flex items-start justify-between gap-8">
          <div className="max-w-xl">
            <SectionLabel className="reveal">My Work</SectionLabel>
            <PageHeading className="reveal mt-4" style={{ '--d': 1 }}>
              Featured Projects
            </PageHeading>
            <p className="reveal mt-4 max-w-md text-[15px] leading-relaxed text-ink-soft" style={{ '--d': 2 }}>
              Here are some of my recent projects. Each project is a step towards building better and more useful
              digital solutions.
            </p>
          </div>

          <HandNote className="reveal mr-4 hidden -rotate-6 text-[26px] sm:block" style={{ '--d': 2 }}>
            <span className="block">Ideas</span>
            <span className="block pl-3 text-xl">↘</span>
            <span className="block pl-5">Code</span>
            <span className="block pl-8 text-xl">↘</span>
            <span className="block pl-7">Impact</span>
          </HandNote>
        </div>

        {/* project index, set like a contents line */}
        <p className="reveal mt-10 flex items-center gap-4 border-y-[3px] border-double border-ink/85 py-2.5 text-[10.5px] font-bold uppercase tracking-[0.18em] text-ink" style={{ '--d': 3 }}>
          <span>{String(projects.length).padStart(2, '0')} Projects</span>
          <span aria-hidden="true" className="h-px flex-1 bg-rule" />
          <span className="hidden text-muted sm:inline">Live sites · Case studies</span>
        </p>

        <div className="divide-y divide-rule">
          {projects.map((project, i) => (
            <ProjectRow
              key={project.slug}
              project={project}
              index={i}
              className={`py-12 md:py-16 ${i === 0 ? 'reveal' : 'reveal-scroll'}`}
              style={i === 0 ? { '--d': 4 } : undefined}
            />
          ))}
        </div>
      </section>
    </Container>
  );
}
