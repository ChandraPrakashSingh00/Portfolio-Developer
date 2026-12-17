import { Container, PageHeading, SlashList, usePageTitle } from '../components/ui';
import ProjectPanel from '../components/ProjectPanel';
import { projects } from '../data/portfolio';

export default function Projects() {
  usePageTitle(
    'Products',
    'Featured products by Chandra Prakash Singh — HSRIF, a heat stress risk forecast for Delhi; BlueMart, a multi-category e-commerce platform; Shelf UI, an open-source React component library; Menuo, digital menus for restaurants; and H.K Wedding Events, a wedding decoration and catering website.',
  );

  return (
    <Container>
      <section className="pt-10 pb-12 md:pt-16">
        <PageHeading className="reveal">Featured Products</PageHeading>
        <div
          className="reveal mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
          style={{ '--d': 1 }}
        >
          <p className="max-w-[52ch] text-[17px] leading-relaxed text-ink-soft">
            Here are some of my recent products. Each product is a step towards building better and more useful digital
            solutions.
          </p>
          <SlashList items={['Ideas', 'Code', 'Impact']} className="font-display text-[1.35rem] font-bold" />
        </div>

        {/* on roomy screens the panels pin under the navbar and the next one slides over;
            the one holding keyboard focus comes to the front */}
        <ol className="mt-10 space-y-6 md:mt-14 lg:space-y-10">
          {projects.map((project, i) => (
            <li
              key={project.slug}
              style={{ top: `${92 + i * 14}px` }}
              className="focus-within:z-10 [@media(min-width:1024px)_and_(min-height:740px)]:sticky"
            >
              <ProjectPanel project={project} className={i === 0 ? 'reveal' : ''} />
            </li>
          ))}
        </ol>
      </section>
    </Container>
  );
}
