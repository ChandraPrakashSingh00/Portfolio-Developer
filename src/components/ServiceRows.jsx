import { Link } from 'react-router-dom';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { SectionHeading } from './ui';
import { services } from '../data/portfolio';

/**
 * Home page "What I Do": one big numbered row per service, each opening its page. On hover or
 * keyboard focus, lime floods up through the row and the arrow turns toward where it leads.
 */
export default function ServiceRows() {
  return (
    <section className="pt-16 md:pt-24" aria-labelledby="what-i-do">
      <SectionHeading
        id="what-i-do"
        eyebrow="02 / Services"
        className="reveal-scroll"
        aside={
          <Link
            viewTransition
            to="/services"
            className="group inline-flex items-center gap-2 py-1 text-[15px] font-semibold text-accent hover:text-accent-dark"
          >
            View all services
            <FiArrowRight className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        }
      >
        What I Do
      </SectionHeading>

      <ul className="mt-8 border-t border-rule md:mt-10">
        {services.map(({ slug, title, summary, icon: Icon }, i) => (
          <li key={slug} className="reveal-scroll border-b border-rule" style={{ '--d': i % 2 }}>
            <Link
              viewTransition
              to={`/services/${slug}`}
              className="service-row group relative grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 px-1 py-7 focus-visible:outline-offset-0 sm:gap-x-8 md:px-4 md:py-9"
            >
              <span aria-hidden="true" className="service-fill" />
              <span className="relative self-start pt-2 font-display text-[14px] font-bold text-muted tabular-nums transition-colors duration-300 group-hover:text-night group-focus-visible:text-night md:pt-3 md:text-[16px]">
                /0{i + 1}
              </span>
              <span className="relative min-w-0">
                <span className="flex items-center gap-3 font-display text-[clamp(1.5rem,4.2vw,3.4rem)] leading-[1.02] font-bold tracking-[-0.03em] transition-colors duration-300 group-hover:text-night group-focus-visible:text-night">
                  {title}
                  <Icon
                    aria-hidden="true"
                    className="hidden shrink-0 text-[0.6em] text-accent transition-colors duration-300 group-hover:text-night group-focus-visible:text-night sm:block"
                  />
                </span>
                <span className="mt-2 block max-w-[60ch] text-[15px] leading-relaxed text-ink-soft transition-colors duration-300 group-hover:text-night/80 group-focus-visible:text-night/80 md:text-[16px]">
                  {summary}
                </span>
              </span>
              <span
                aria-hidden="true"
                className="relative grid h-12 w-12 place-items-center rounded-full border border-line text-[20px] transition-[rotate,border-color,background-color,color] duration-300 group-hover:rotate-45 group-hover:border-night group-hover:bg-night group-hover:text-neon group-focus-visible:rotate-45 group-focus-visible:border-night group-focus-visible:bg-night group-focus-visible:text-neon motion-reduce:group-hover:rotate-0 md:h-16 md:w-16 md:text-[24px]"
              >
                <FiArrowUpRight />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
