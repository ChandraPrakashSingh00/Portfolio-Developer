import { FiCheck } from 'react-icons/fi';
import { Container, PageHeading, SectionLabel, usePageTitle } from '../components/ui';
import { experience, whatIDo } from '../data/portfolio';

const chronological = [...experience].reverse();
const currentJob = experience.find((job) => job.current);

/** Milestone timeline of the career so far, oldest to newest; the current role pulses. */
function CareerPath() {
  return (
    <div className="reveal mt-10 border-y-[3px] border-double border-ink/85 py-5 md:py-6" style={{ '--d': 3 }}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-ink">Career path</p>
        {currentJob && (
          <p className="text-[14px] text-ink-soft">
            Now: <strong className="font-semibold text-ink">{currentJob.role}</strong>
          </p>
        )}
      </div>

      <ol className="mt-6 grid" style={{ gridTemplateColumns: `repeat(${chronological.length}, minmax(0, 1fr))` }}>
        {chronological.map((job, i) => {
          const last = i === chronological.length - 1;
          return (
            <li key={job.company} className="relative pr-3">
              {/* connector to the next milestone */}
              {!last && <span aria-hidden="true" className="absolute top-1.25 right-0 left-3 h-px bg-ink/30" />}
              <span aria-hidden="true" className="relative block h-3 w-3">
                {job.current && (
                  <span className="absolute inset-0 animate-ping rounded-full bg-accent/60 motion-reduce:animate-none" />
                )}
                <span
                  className={`absolute inset-0 rounded-full ${job.current ? 'bg-accent' : 'border-2 border-ink/50 bg-paper'}`}
                />
              </span>
              <span className="mt-3 block text-[12.5px] font-semibold leading-tight text-ink sm:text-[13.5px]">
                {job.company}
              </span>
              <span className="mt-0.5 block text-[11.5px] leading-snug text-muted sm:text-[12px]">
                {job.current ? 'Now' : job.type}
                {!job.current && job.duration && <span className="hidden sm:inline"> · {job.duration}</span>}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function ExperienceItem({ job, number, index }) {
  return (
    <li
      className="reveal grid gap-5 border-b border-rule py-10 md:grid-cols-[150px_1fr] md:gap-10 md:py-12"
      style={{ '--d': index + 4 }}
    >
      {/* dateline */}
      <div className="flex items-center gap-5 md:block">
        <span
          aria-hidden="true"
          className="font-display text-[2.75rem] leading-none text-transparent [-webkit-text-stroke:1px_var(--color-accent)] opacity-80"
        >
          {String(number).padStart(2, '0')}
        </span>
        <div className="md:mt-4">
          {job.current ? (
            <p className="flex items-center gap-2 text-[14px] font-semibold text-accent">
              <span
                aria-hidden="true"
                className="h-2 w-2 animate-pulse rounded-full bg-accent motion-reduce:animate-none"
              />
              {job.period || 'Present'}
            </p>
          ) : (
            <>
              {job.duration && <p className="text-[14px] font-semibold text-ink">{job.duration}</p>}
              {job.period && <p className="text-[12.5px] text-muted">{job.period}</p>}
            </>
          )}
          <span className="mt-2 inline-block border border-rule bg-paper-light px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-ink-soft">
            {job.type}
          </span>
        </div>
      </div>

      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">{job.role}</p>
        <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.05] text-ink">{job.company}</h2>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-soft">{job.description}</p>

        {job.highlights?.length > 0 && (
          <ul className="mt-5 max-w-xl space-y-2">
            {job.highlights.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-[14px] text-ink">
                <FiCheck aria-hidden="true" className="mt-1 shrink-0 text-accent" />
                {point}
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}

export default function Experience() {
  usePageTitle(
    'Experience',
    'The journey of Chandra Prakash Singh — an internship at DIGI GROUP, a year as a full stack developer at Tirahuttech, a project with IIT Roorkee and freelance client work.',
  );

  return (
    <Container>
      <section className="py-10 md:py-14">
        <SectionLabel className="reveal">Experience</SectionLabel>
        <PageHeading className="reveal mt-4" style={{ '--d': 1 }}>
          My Journey
        </PageHeading>
        <p className="reveal mt-4 max-w-md text-[15px] leading-relaxed text-ink-soft" style={{ '--d': 2 }}>
          From my first internship and a year as a full stack developer to a project with IIT Roorkee and my own
          client work.
        </p>

        <CareerPath />

        <div className="grid gap-12 lg:grid-cols-[1fr_300px] lg:gap-16">
          <ol>
            {experience.map((job, i) => (
              <ExperienceItem key={job.company} job={job} number={experience.length - i} index={i} />
            ))}
          </ol>

          <aside
            className="reveal self-start border border-rule bg-paper-light p-6 md:p-7 lg:sticky lg:top-24 lg:mt-10"
            style={{ '--d': 5 }}
            aria-labelledby="what-i-do"
          >
            <h2 id="what-i-do" className="text-[17px] font-bold">
              What I Do
            </h2>
            <ul className="mt-5 space-y-4">
              {whatIDo.map(({ label, icon: Icon }) => (
                <li key={label} className="flex items-center gap-3.5 text-[14px] text-ink-soft">
                  <Icon className="shrink-0 text-[18px] text-ink" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>

            <blockquote className="mt-10 border-t border-rule pt-6">
              <span aria-hidden="true" className="block font-display text-5xl leading-[0.4] text-accent">
                “
              </span>
              <p className="mt-2 pl-5 font-serif text-[1.05rem] font-normal italic leading-snug text-ink">
                Small steps every day lead to big results.”
              </p>
            </blockquote>
          </aside>
        </div>
      </section>
    </Container>
  );
}
