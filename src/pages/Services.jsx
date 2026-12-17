import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheckCircle, FiLayers, FiMessageCircle, FiPlus, FiZap } from 'react-icons/fi';
import { Button, Container, PageHeading, SectionHeading, Slash, SlashList, usePageTitle } from '../components/ui';
import { CtaPanel, CustomProjectCard, ProcessSteps, ServiceCard } from '../components/serviceUi';
import { profile, projects, serviceFaqs, services } from '../data/portfolio';

const reasons = [
  {
    icon: FiLayers,
    title: 'End to end',
    text: 'Frontend, backend and database: one developer for the whole product, so nothing gets lost in between.',
  },
  {
    icon: FiZap,
    title: 'Real products',
    text: `${projects.length} live products, from an online store and a restaurant SaaS to a climate risk forecast.`,
  },
  {
    icon: FiCheckCircle,
    title: 'Accessible by default',
    text: 'Keyboard support, clear contrast and screen reader labels: the same care that went into Shelf UI.',
  },
  {
    icon: FiMessageCircle,
    title: 'Clear communication',
    text: `Regular updates in ${profile.languages.replace(', ', ' or ')}, whichever suits you.`,
  },
];

export default function Services() {
  usePageTitle(
    'Services',
    'Services by Chandra Prakash Singh — web app development, e-commerce stores, business websites, frontend & UI development, and backend & APIs.',
  );

  return (
    <Container>
      <section className="pt-10 md:pt-16">
        <p className="reveal flex items-center gap-2.5 text-[13px] font-semibold tracking-[0.2em] text-accent uppercase">
          <Slash /> Services
        </p>
        <PageHeading className="reveal mt-4 max-w-[16ch]" style={{ '--d': 1 }}>
          What I Can Build for You
        </PageHeading>
        <div
          className="reveal mt-6 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
          style={{ '--d': 2 }}
        >
          <div>
            <p className="max-w-[56ch] text-[17px] leading-relaxed text-ink-soft">
              From a fast business website to a full web app with accounts and payments, I take projects from the
              first idea to launch. Pick a service to see what&apos;s included, or tell me what you have in mind.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/contact" className="shadow-neon">
                Start a project
                <FiArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
              </Button>
              <Button to="/products" variant="outline">
                See my products
              </Button>
            </div>
          </div>
          <SlashList items={['Plan', 'Build', 'Launch']} className="font-display text-[1.35rem] font-bold" />
        </div>
      </section>

      <section aria-label="All services" className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {services.map((service, i) => (
          <ServiceCard
            key={service.slug}
            service={service}
            index={i}
            className={i < 3 ? 'reveal' : 'reveal-scroll'}
            style={{ '--d': i < 3 ? i + 3 : i % 3 }}
          />
        ))}
        <CustomProjectCard className="reveal-scroll" style={{ '--d': services.length % 3 }} />
      </section>

      <section className="pt-20 md:pt-32" aria-labelledby="process">
        <SectionHeading id="process" eyebrow="How it works" className="reveal-scroll">
          From Idea to Launch
        </SectionHeading>
        <ProcessSteps className="mt-10 md:mt-14" />
      </section>

      <section className="pt-20 md:pt-32" aria-labelledby="why-me">
        <SectionHeading id="why-me" eyebrow="Why me" className="reveal-scroll">
          Why Work with Me
        </SectionHeading>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 md:mt-10 lg:grid-cols-4 lg:gap-6">
          {reasons.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="reveal-scroll neon-card p-6 sm:p-7" style={{ '--d': i }}>
              <Icon aria-hidden="true" className="text-[26px] text-accent" />
              <h3 className="mt-6 font-display text-[1.35rem] leading-tight font-bold tracking-[-0.02em]">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section
        className="grid gap-10 pt-20 pb-16 md:pt-32 md:pb-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16"
        aria-labelledby="faq"
      >
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="faq" eyebrow="FAQ" className="reveal-scroll">
            Questions, Answered
          </SectionHeading>
          <p className="reveal-scroll mt-5 max-w-[40ch] text-[17px] leading-relaxed text-ink-soft">
            Don&apos;t see yours here? Ask me anything on the{' '}
            <Link
              viewTransition
              to="/contact"
              className="font-semibold text-accent underline decoration-line underline-offset-4 hover:decoration-accent"
            >
              contact page
            </Link>
            .
          </p>
        </div>

        <div className="reveal-scroll border-t border-rule">
          {serviceFaqs.map(({ q, a }) => (
            <details key={q} className="faq group border-b border-rule">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-[clamp(1.15rem,1.8vw,1.4rem)] leading-snug font-bold tracking-[-0.015em] transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
                {q}
                <span
                  aria-hidden="true"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-[18px] transition-[rotate,background-color,color,border-color] duration-300 group-open:rotate-45 group-open:border-neon group-open:bg-neon group-open:text-night"
                >
                  <FiPlus />
                </span>
              </summary>
              <p className="max-w-[62ch] pb-6 text-[16px] leading-relaxed text-ink-soft">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <CtaPanel />
    </Container>
  );
}
