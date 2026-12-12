import { Link } from 'react-router-dom';
import { FiArrowRight, FiMail } from 'react-icons/fi';
import { Button, Container, SectionHeading, Slash, usePageTitle } from '../components/ui';
import ProjectCard from '../components/ProjectCard';
import Ticker from '../components/Ticker';
import HeroPortrait from '../components/HeroPortrait';
import Achievements from '../components/Achievements';
import { experience, profile, projects, stats } from '../data/portfolio';

// Wide and narrow cards trade places from row to row.
const cardSpans = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7'];

const isFreelancing = experience.some((job) => job.current && job.type === 'Freelance');

export default function Home() {
  usePageTitle();

  return (
    <>
      <Container>
        <section className="grid items-center gap-12 pt-8 pb-14 md:pt-12 lg:grid-cols-[1.16fr_1fr] lg:gap-6 lg:pb-20">
          <div>
            <p className="reveal text-[17px] text-ink-soft md:text-[19px]">Hi, I&apos;m Chandra</p>

            <h1
              className="reveal mt-4 font-display text-[clamp(2.5rem,5.5vw,5.1rem)] leading-none font-bold tracking-[-0.035em]"
              style={{ '--d': 1 }}
            >
              Software Developer Building <span className="text-accent">Digital Experiences.</span>
            </h1>

            <p
              className="reveal mt-7 max-w-[54ch] text-[17px] leading-relaxed text-ink-soft"
              style={{ '--d': 2 }}
            >
              I&apos;m {profile.name}, a passionate software developer focused on creating modern, scalable and
              user-friendly web applications. I love solving real-world problems with clean code and creative ideas.
            </p>

            <div className="reveal mt-9 flex flex-wrap gap-3" style={{ '--d': 3 }}>
              <Button to="/projects" className="shadow-neon">
                View My Projects
                <FiArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
              </Button>
              <Button to="/contact" variant="outline">
                Let&apos;s Talk
              </Button>
            </div>

            {isFreelancing && (
              <p className="reveal mt-8 flex items-center gap-2.5 text-[15px] text-ink-soft" style={{ '--d': 4 }}>
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-neon shadow-neon" />
                Available for freelance projects
              </p>
            )}
          </div>

          <HeroPortrait name={profile.name} className="mx-auto max-w-146 lg:mr-0" />
        </section>

        <dl className="reveal grid grid-cols-2 gap-y-8 pb-14 md:grid-cols-4 lg:pb-16" style={{ '--d': 4 }}>
          {stats.map((stat, i) => (
            <div key={stat.label} className="flex items-center gap-5 lg:gap-7">
              {/* the leaning divider between neighbours; phones show two per row */}
              {i > 0 && (
                <Slash className={`text-[56px] bg-neon/35 w-[3px]! ${i % 2 === 0 ? 'max-md:hidden' : ''}`} />
              )}
              <div className="flex flex-col-reverse">
                <dt className="mt-1 text-[15px] text-ink-soft">{stat.label}</dt>
                <dd className="font-display text-[2.6rem] leading-none font-bold tracking-[-0.03em] lg:text-[3rem]">
                  {stat.value}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </Container>

      <Ticker />

      <Container>
        <section className="pt-16 md:pt-24" aria-labelledby="selected-work">
          <SectionHeading
            id="selected-work"
            className="reveal-scroll"
            aside={
              <Link
                viewTransition
                to="/projects"
                className="group inline-flex items-center gap-2 py-1 text-[15px] font-semibold text-accent hover:text-accent-dark"
              >
                View all {projects.length} projects
                <FiArrowRight className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            }
          >
            Featured Projects
          </SectionHeading>

          <div className="mt-8 grid gap-5 md:mt-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
            {projects.slice(0, 4).map((project, i) => (
              <ProjectCard
                key={project.slug}
                project={project}
                className={`reveal-scroll ${cardSpans[i]}`}
                style={{ '--d': i % 2 }}
              />
            ))}
          </div>
        </section>

        <Achievements />

        <section
          className="reveal-scroll relative overflow-hidden rounded-panel bg-neon px-6 py-12 text-night sm:px-10 md:px-14 md:py-20"
          aria-labelledby="cta-heading"
        >
          {/* oversized slashes cut into the panel's right edge */}
          <div aria-hidden="true" className="absolute -inset-y-6 right-[4%] hidden gap-6 lg:flex">
            <span className="w-28 -skew-x-12 rounded-[28px] bg-night/10" />
            <span className="w-14 -skew-x-12 rounded-[28px] bg-night/10" />
            <span className="w-6 -skew-x-12 rounded-full bg-night/10" />
          </div>

          <div className="relative max-w-3xl">
            <h2
              id="cta-heading"
              className="font-display text-[clamp(2rem,5vw,3.9rem)] leading-[1.02] font-bold tracking-[-0.035em]"
            >
              Have a project in mind? Let&apos;s build it together.
            </h2>
            <p className="mt-5 max-w-[52ch] text-[17px] leading-relaxed font-medium">
              Whether it&apos;s a new product, a website for your business or an opportunity to collaborate, I&apos;d love
              to hear about it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/contact" variant="dark">
                Let&apos;s Talk
                <FiArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
              </Button>
              <Button href={`mailto:${profile.email}`} variant="darkOutline">
                <FiMail aria-hidden="true" /> Email Me
              </Button>
            </div>
          </div>
        </section>
      </Container>
    </>
  );
}
