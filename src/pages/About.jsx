import { FiArrowRight, FiBriefcase, FiGlobe, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { LuGraduationCap } from 'react-icons/lu';
import { Button, Container, EmailText, PageHeading, usePageTitle } from '../components/ui';
import { experience, profile } from '../data/portfolio';
import aboutPhoto from '../assets/about-photo.webp';

const currentRole = experience.find((job) => job.current);

const facts = [
  currentRole && { label: 'Currently', value: currentRole.role, icon: FiBriefcase },
  { label: 'Location', value: profile.locationFull, icon: FiMapPin },
  { label: 'Education', value: profile.education, icon: LuGraduationCap },
  { label: 'Languages', value: profile.languages, icon: FiGlobe },
  { label: 'Phone', value: profile.phone, icon: FiPhone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  { label: 'Email', value: <EmailText address={profile.email} />, icon: FiMail, href: `mailto:${profile.email}` },
].filter(Boolean);

export default function About() {
  usePageTitle(
    'About',
    'About Chandra Prakash Singh — a software developer from Greater Noida with a B.C.A in Computer Applications, an internship at DIGI GROUP, a year at Tirahuttech, an IIT Roorkee project and freelance client work.',
  );

  const [lead, ...rest] = profile.bio;

  return (
    <Container>
      <section className="pt-10 pb-12 md:pt-16">
        {/* one column on phones: heading, portrait, story. From lg the portrait takes the left column. */}
        <div className="grid gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[auto_1fr] lg:gap-x-16 xl:gap-x-20">
          <PageHeading className="reveal lg:col-start-2">A Little Bit About Me</PageHeading>

          {/* stays in view while the story scrolls past it */}
          <figure
            className="reveal max-w-lg lg:sticky lg:top-26 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:max-w-none lg:self-start"
            style={{ '--d': 1 }}
          >
            <img
              src={aboutPhoto}
              alt={`Portrait of ${profile.name}`}
              width="800"
              height="1000"
              decoding="async"
              className="block aspect-4/5 w-full rounded-panel border border-rule object-cover lg:max-h-[calc(100dvh-8.5rem)]"
            />
          </figure>

          <div className="lg:col-start-2">
            <p
              className="reveal text-[clamp(1.2rem,2vw,1.5rem)] leading-[1.5] font-medium text-ink"
              style={{ '--d': 1 }}
            >
              {lead}
            </p>
            {rest.map((paragraph) => (
              <p
                key={paragraph.slice(0, 24)}
                className="reveal mt-6 max-w-[65ch] text-[17px] leading-[1.75] text-ink-soft"
                style={{ '--d': 2 }}
              >
                {paragraph}
              </p>
            ))}
            <div className="reveal mt-9 flex flex-wrap gap-3" style={{ '--d': 3 }}>
              <Button to="/contact">
                Let&apos;s Talk
                <FiArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
              </Button>
              <Button to="/experience" variant="outline">
                See my experience
              </Button>
            </div>

            <section aria-labelledby="at-a-glance" className="mt-14 md:mt-20">
              <h2 id="at-a-glance" className="font-display text-[1.35rem] font-bold tracking-[-0.01em]">
                At a glance
              </h2>
              <dl className="mt-4 border-t border-rule">
                {facts.map(({ label, value, icon: Icon, href }) => (
                  <div
                    key={label}
                    className="grid grid-cols-[1.25rem_6rem_minmax(0,1fr)] items-baseline gap-x-3 border-b border-rule py-4 text-[16px] sm:grid-cols-[1.25rem_9rem_minmax(0,1fr)]"
                  >
                    <Icon aria-hidden="true" className="translate-y-0.5 text-accent" />
                    <dt className="text-muted">{label}</dt>
                    <dd className="wrap-break-word">
                      {href ? (
                        <a href={href} className="transition-colors hover:text-accent">
                          {value}
                        </a>
                      ) : (
                        value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
        </div>

        <figure className="reveal-scroll mt-20 md:mt-32">
          <blockquote className="max-w-[22ch] font-display text-[clamp(1.9rem,4.8vw,3.9rem)] leading-[1.08] font-bold tracking-[-0.03em] md:max-w-[26ch]">
            “{profile.quote}”
          </blockquote>
          <figcaption className="mt-6 text-[16px] text-ink-soft">{profile.name}</figcaption>
        </figure>
      </section>
    </Container>
  );
}
