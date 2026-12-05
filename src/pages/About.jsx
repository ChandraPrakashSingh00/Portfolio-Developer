import { FiArrowRight, FiBriefcase, FiDownload, FiGlobe, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { LuGraduationCap } from 'react-icons/lu';
import { Button, Container, PageHeading, SectionLabel, usePageTitle } from '../components/ui';
import { experience, profile } from '../data/portfolio';
import aboutPhoto from '../assets/about-photo.webp';

const currentRole = experience.find((job) => job.current);

const facts = [
  { label: 'Location', value: profile.locationFull, icon: FiMapPin },
  { label: 'Email', value: profile.email, icon: FiMail, href: `mailto:${profile.email}` },
  { label: 'Phone', value: profile.phone, icon: FiPhone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  { label: 'Education', value: profile.education, icon: LuGraduationCap },
  { label: 'Languages', value: profile.languages, icon: FiGlobe },
  currentRole && { label: 'Currently', value: currentRole.role, icon: FiBriefcase },
].filter(Boolean);

function Portrait() {
  return (
    <figure className="reveal relative mx-auto w-full max-w-md lg:mx-0" style={{ '--d': 2 }}>
      <div className="relative pr-4 pb-4">
        {/* offset lime block, like a print laid over a neon card */}
        <div aria-hidden="true" className="absolute top-4 right-0 bottom-0 left-4 bg-neon shadow-[0_0_44px_-10px_var(--color-neon)]" />
        <div className="relative border border-ink/80 bg-paper-light p-2 sm:p-2.5">
          <img
            src={aboutPhoto}
            alt={`Portrait of ${profile.name}`}
            width="800"
            height="1000"
            loading="lazy"
            decoding="async"
            className="block aspect-4/5 w-full object-cover"
          />
        </div>
      </div>
      <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-rule pt-3 text-[10px] font-bold uppercase tracking-[0.16em] sm:text-[10.5px]">
        <span className="whitespace-nowrap text-ink">{profile.name}</span>
        <span className="whitespace-nowrap text-muted">{profile.role}</span>
      </figcaption>
    </figure>
  );
}

export default function About() {
  usePageTitle(
    'About',
    'About Chandra Prakash Singh — a software developer from Greater Noida with a B.C.A in Computer Applications, an internship at DIGI GROUP, a year at Tirahuttech, an IIT Roorkee project and freelance client work.',
  );

  const [lead, ...rest] = profile.bio;

  return (
    <Container>
      <section className="py-10 md:py-14">
        <SectionLabel className="reveal">About Me</SectionLabel>
        <PageHeading className="reveal mt-4" style={{ '--d': 1 }}>
          A Little Bit About Me
        </PageHeading>

        <div className="mt-10 grid items-start gap-12 md:mt-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Portrait />

          <article className="reveal max-w-2xl" style={{ '--d': 3 }}>
            {/* lead paragraph with a newspaper drop cap */}
            <p className="text-[17px] leading-relaxed text-ink first-letter:float-left first-letter:mt-1 first-letter:mr-3 first-letter:font-display first-letter:text-[4.6rem] first-letter:leading-[0.78] first-letter:text-accent md:text-[18px]">
              {lead}
            </p>
            {rest.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="mt-5 text-[15.5px] leading-relaxed text-ink-soft">
                {paragraph}
              </p>
            ))}

            <div className="mt-9 flex flex-wrap items-end justify-between gap-6 border-t border-rule pt-6">
              <div>
                <p className="-rotate-3 font-signature text-[2.7rem] leading-none text-ink" aria-hidden="true">
                  {profile.name}
                </p>
                <p className="mt-1 pl-10 text-[12.5px] text-ink-soft">{profile.role}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button to="/contact">
                  Let&apos;s Talk <FiArrowRight className="transition-transform group-hover:translate-x-0.5" />
                </Button>
                <Button href={profile.resume} variant="outline" download={profile.resumeFileName}>
                  Resume <FiDownload className="transition-transform group-hover:translate-y-0.5" />
                </Button>
              </div>
            </div>
          </article>
        </div>

        {/* fact box */}
        <section
          aria-labelledby="at-a-glance"
          className="reveal-scroll mt-16 border-y-[3px] border-double border-ink/85 md:mt-20"
        >
          <h2
            id="at-a-glance"
            className="border-b border-rule py-3 text-[10.5px] font-bold uppercase tracking-[0.18em] text-ink"
          >
            At a glance
          </h2>
          <dl className="grid sm:grid-cols-2 lg:grid-cols-3">
            {facts.map(({ label, value, icon: Icon, href }) => (
              <div
                key={label}
                className="flex items-start gap-3.5 border-b border-rule py-5 last:border-b-0 sm:px-5 sm:odd:pl-0 sm:nth-last-[-n+2]:border-b-0 lg:border-l lg:px-6 lg:odd:pl-6 lg:nth-[3n+1]:border-l-0 lg:nth-[3n+1]:pl-0 lg:nth-last-[-n+3]:border-b-0"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-rule text-[15px] text-accent">
                  <Icon aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <dt className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-muted">{label}</dt>
                  <dd className="mt-1 wrap-break-word text-[15px] text-ink">
                    {href ? (
                      <a href={href} className="transition-colors hover:text-accent">
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </section>

        {/* pull quote */}
        <figure className="reveal-scroll mx-auto mt-16 max-w-3xl text-center md:mt-20">
          <span aria-hidden="true" className="block font-display text-7xl leading-[0.5] text-accent">
            “
          </span>
          <blockquote className="mt-4 font-serif text-[clamp(1.5rem,3vw,2.15rem)] font-normal italic leading-snug text-ink">
            {profile.quote}
          </blockquote>
          <figcaption className="mt-5 text-[10.5px] font-bold uppercase tracking-[0.18em] text-muted">
            — {profile.name}
          </figcaption>
        </figure>
      </section>
    </Container>
  );
}
