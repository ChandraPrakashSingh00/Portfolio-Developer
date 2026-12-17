import { Link, useParams } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa6';
import { FiArrowLeft, FiArrowRight, FiCheck } from 'react-icons/fi';
import { Button, Container, PageHeading, SectionHeading, Slash, usePageTitle } from '../components/ui';
import { CtaPanel, CustomProjectCard, ProcessSteps, TechChips } from '../components/serviceUi';
import ProjectCard from '../components/ProjectCard';
import { profile, projects, services } from '../data/portfolio';
import NotFound from './NotFound';

const whatsappUrl = `https://wa.me/${profile.whatsapp.replace(/\D/g, '')}`;

/** Previous / next service. */
function ServicePager({ index }) {
  const prev = services[(index - 1 + services.length) % services.length];
  const next = services[(index + 1) % services.length];
  const card =
    'group flex items-center gap-5 neon-card p-6 transition-[border-color,box-shadow] duration-300 hover:border-accent/60 hover:shadow-lift sm:p-8';
  const title =
    'mt-1 block font-display text-[1.5rem] leading-tight font-bold tracking-[-0.02em] transition-colors group-hover:text-accent';

  return (
    <nav aria-label="More services" className="reveal-scroll mt-16 grid gap-5 sm:grid-cols-2 md:mt-24">
      <Link viewTransition to={`/services/${prev.slug}`} className={card}>
        <FiArrowLeft aria-hidden="true" className="shrink-0 text-[22px] text-accent" />
        <span>
          <span className="text-[15px] text-muted">Previous service</span>
          <span className={title}>{prev.title}</span>
        </span>
      </Link>
      <Link viewTransition to={`/services/${next.slug}`} className={`${card} justify-end text-right`}>
        <span>
          <span className="text-[15px] text-muted">Next service</span>
          <span className={title}>{next.title}</span>
        </span>
        <FiArrowRight aria-hidden="true" className="shrink-0 text-[22px] text-accent" />
      </Link>
    </nav>
  );
}

export default function ServiceDetail() {
  const { slug } = useParams();
  const index = services.findIndex((s) => s.slug === slug);
  const service = services[index];
  usePageTitle(service?.title ?? 'Service not found', service?.summary);

  if (!service) return <NotFound />;

  const Icon = service.icon;
  const related = service.projects.map((s) => projects.find((p) => p.slug === s)).filter(Boolean);
  // the Contact form opens with this service's topic already picked
  const contactTo = `/contact?topic=${encodeURIComponent(service.topic)}`;

  return (
    <Container>
      <article className="pt-8 md:pt-12">
        <Link
          viewTransition
          to="/services"
          className="reveal group inline-flex items-center gap-2 text-[15px] font-semibold text-accent hover:text-accent-dark"
        >
          <FiArrowLeft aria-hidden="true" className="transition-transform group-hover:-translate-x-0.5" /> All
          services
        </Link>

        <header className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-14">
          <div>
            <p
              className="reveal flex items-center gap-2.5 text-[13px] font-semibold tracking-[0.2em] text-accent uppercase"
              style={{ '--d': 1 }}
            >
              <Slash /> Service /0{index + 1}
            </p>
            <PageHeading className="reveal mt-4" style={{ '--d': 1 }}>
              {service.title}
            </PageHeading>
            <p
              className="reveal mt-6 max-w-[48ch] text-[clamp(1.1rem,1.6vw,1.3rem)] leading-relaxed font-medium text-ink"
              style={{ '--d': 2 }}
            >
              {service.summary}
            </p>
            <div className="reveal mt-8 flex flex-wrap gap-3" style={{ '--d': 3 }}>
              <Button to={contactTo} className="shadow-neon">
                Start a project
                <FiArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
              </Button>
              <Button href={whatsappUrl} variant="outline">
                <FaWhatsapp aria-hidden="true" className="text-[18px]" /> Ask on WhatsApp
              </Button>
            </div>
          </div>

          {/* the service at a glance */}
          <aside aria-label="At a glance" className="reveal relative overflow-hidden neon-card p-6 sm:p-8" style={{ '--d': 2 }}>
            <Icon aria-hidden="true" className="pointer-events-none absolute -top-6 -right-6 text-[9rem] text-neon/8" />
            <span className="relative grid h-16 w-16 place-items-center rounded-2xl bg-neon text-[28px] text-night shadow-neon">
              <Icon aria-hidden="true" />
            </span>
            <dl className="relative mt-7 space-y-6">
              <div>
                <dt className="text-[13px] font-semibold tracking-[0.18em] text-muted uppercase">Ideal for</dt>
                <dd className="mt-2 text-[16px] leading-relaxed">{service.idealFor}</dd>
              </div>
              <div>
                <dt className="text-[13px] font-semibold tracking-[0.18em] text-muted uppercase">Tech I use</dt>
                <dd className="mt-3">
                  <TechChips names={service.tech} />
                </dd>
              </div>
            </dl>
          </aside>
        </header>

        <section
          className="mt-16 grid gap-12 md:mt-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16"
          aria-labelledby="overview"
        >
          <div>
            <SectionHeading id="overview" eyebrow="Overview" className="reveal-scroll">
              About This Service
            </SectionHeading>
            <p className="reveal-scroll mt-6 max-w-[62ch] text-[17px] leading-[1.75] text-ink-soft">
              {service.description}
            </p>
          </div>

          <div>
            <h2 className="reveal-scroll font-display text-[1.35rem] font-bold tracking-[-0.01em]">What&apos;s included</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {service.deliverables.map((item, i) => (
                <li
                  key={item}
                  className="reveal-scroll flex items-start gap-3.5 rounded-2xl border border-rule bg-paper/60 p-4 text-[16px] leading-snug transition-colors hover:border-accent/60"
                  style={{ '--d': i % 2 }}
                >
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-neon/15 text-[14px] text-accent">
                    <FiCheck aria-hidden="true" />
                  </span>
                  <span className="pt-0.5">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {related.length > 0 && (
          <section className="mt-16 md:mt-24" aria-labelledby="related-work">
            <SectionHeading
              id="related-work"
              eyebrow="Proof"
              className="reveal-scroll"
              aside={
                <Link
                  viewTransition
                  to="/products"
                  className="group inline-flex items-center gap-2 py-1 text-[15px] font-semibold text-accent hover:text-accent-dark"
                >
                  All products
                  <FiArrowRight className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              }
            >
              Built with This Service
            </SectionHeading>
            <div className="mt-8 grid gap-5 md:mt-10 md:grid-cols-2 lg:gap-6">
              {related.map((project, i) => (
                <ProjectCard key={project.slug} project={project} className="reveal-scroll" style={{ '--d': i }} />
              ))}
              {/* an odd one out gets a partner, so the row stays even */}
              {related.length % 2 === 1 && (
                <CustomProjectCard
                  title="Your project could be next."
                  to={contactTo}
                  className="reveal-scroll"
                  style={{ '--d': 1 }}
                />
              )}
            </div>
          </section>
        )}

        <section className="mt-16 md:mt-24" aria-labelledby="process">
          <SectionHeading id="process" eyebrow="How it works" className="reveal-scroll">
            From Idea to Launch
          </SectionHeading>
          <ProcessSteps className="mt-10 md:mt-14" />
        </section>

        <ServicePager index={index} />
      </article>

      <CtaPanel to={contactTo} className="mt-16 md:mt-24" />
    </Container>
  );
}
