import { useRef } from 'react';
import { FiCheck } from 'react-icons/fi';
import { Container, PageHeading, usePageTitle, useScrollProgress } from '../components/ui';
import { experience, whatIDo } from '../data/portfolio';

/** One stop on the timeline; a slash marks it, filled in for the current role. */
function TimelineItem({ job, index, last }) {
  const when = [job.period, job.duration].filter(Boolean).join(', ');
  return (
    <li className="reveal relative pb-12 pl-10 last:pb-0 md:pb-16 md:pl-16" style={{ '--d': index + 2 }}>
      {!last && <span aria-hidden="true" className="absolute top-11 bottom-1 left-[9px] w-px bg-rule md:left-[13px]" />}
      <span
        aria-hidden="true"
        className={`absolute top-1 left-1 h-8 w-2.5 -skew-x-12 rounded-full md:left-2 ${
          job.current ? 'bg-neon shadow-[0_0_20px_-2px_var(--color-neon)]' : 'border-2 border-line'
        }`}
      />

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[15px]">
        <span className="rounded-full border border-rule bg-paper-light px-3 py-1">{job.type}</span>
        {when && <span className={job.current ? 'font-semibold text-accent' : 'text-ink-soft'}>{when}</span>}
      </div>
      <h2 className="mt-4 font-display text-[clamp(1.75rem,3.4vw,2.6rem)] leading-[1.05] font-bold tracking-[-0.03em]">
        {job.company}
      </h2>
      <p className="mt-1.5 text-[17px] text-accent">{job.role}</p>
      <p className="mt-4 max-w-[58ch] text-[17px] leading-relaxed text-ink-soft">{job.description}</p>

      {job.highlights?.length > 0 && (
        <ul className="mt-5 max-w-[58ch] space-y-2">
          {job.highlights.map((point) => (
            <li key={point} className="flex items-start gap-2.5 text-[16px]">
              <FiCheck aria-hidden="true" className="mt-1 shrink-0 text-accent" />
              {point}
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

export default function Experience() {
  usePageTitle(
    'Experience',
    'The journey of Chandra Prakash Singh — an internship at DIGI GROUP, a year as a full stack developer at Tirahuttech, a project with IIT Roorkee and freelance client work.',
  );
  const timelineRef = useRef(null);
  useScrollProgress(timelineRef, { start: 0.7, end: 0.55 });

  return (
    <Container>
      <section className="grid gap-14 pt-10 pb-12 md:pt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        {/* the introduction stays put while the timeline scrolls */}
        <div className="lg:sticky lg:top-30 lg:self-start">
          <PageHeading className="reveal">My Journey</PageHeading>
          <p className="reveal mt-6 max-w-[44ch] text-[17px] leading-relaxed text-ink-soft" style={{ '--d': 1 }}>
            From my first internship and a year as a full stack developer to a project with IIT Roorkee and my own
            client work.
          </p>

          <section aria-labelledby="what-i-do" className="reveal mt-10 max-w-md" style={{ '--d': 2 }}>
            <h2 id="what-i-do" className="font-display text-[1.35rem] font-bold tracking-[-0.01em]">
              What I Do
            </h2>
            <ul className="mt-4 border-t border-rule">
              {whatIDo.map(({ label, icon: Icon }) => (
                <li key={label} className="flex items-center gap-4 border-b border-rule py-3.5 text-[16px]">
                  <Icon className="shrink-0 text-[19px] text-accent" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </section>

          <p className="reveal mt-8 max-w-md text-[17px] text-ink-soft italic" style={{ '--d': 3 }}>
            “Small steps every day lead to big results.”
          </p>
        </div>

        <ol ref={timelineRef} className="relative lg:pt-3">
          {/* lime fills the timeline as you read down it */}
          <span
            aria-hidden="true"
            className="absolute top-1 bottom-0 left-[9px] w-0.5 -translate-x-1/4 origin-top rounded-full bg-neon shadow-[0_0_14px_var(--color-neon)] md:left-[13px] lg:top-4"
            style={{ scale: '1 var(--p, 1)' }}
          />
          {experience.map((job, i) => (
            <TimelineItem key={job.company} job={job} index={i} last={i === experience.length - 1} />
          ))}
        </ol>
      </section>
    </Container>
  );
}
