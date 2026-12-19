import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { Button, Container, SectionHeading, usePageTitle } from '../components/ui';
import ProjectCard from '../components/ProjectCard';
import Ticker from '../components/Ticker';
import HeroPortrait from '../components/HeroPortrait';
import Achievements from '../components/Achievements';
import AtAGlance from '../components/AtAGlance';
import ServiceRows from '../components/ServiceRows';
import { CtaPanel, CustomProjectCard } from '../components/serviceUi';
import DecodeWord from '../components/DecodeWord';
import { experience, profile, projects } from '../data/portfolio';

const featured = projects.slice(0, 4);

const isFreelancing = experience.some((job) => job.current && job.type === 'Freelance');

// the last word of the headline decodes from one to the next
const headlineWords = ['Experiences.', 'Products.', 'Solutions.', 'Platforms.'];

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
              Software Engineer Building{' '}
              <span className="text-accent">
                Digital <DecodeWord words={headlineWords} />
              </span>
            </h1>

            <p
              className="reveal mt-7 max-w-[54ch] text-[17px] leading-relaxed text-ink-soft"
              style={{ '--d': 2 }}
            >
              I&apos;m {profile.name}, a passionate software engineer focused on creating modern, scalable and
              user-friendly web applications. I love solving real-world problems with clean code and creative ideas.
            </p>

            <div className="reveal mt-9 flex flex-wrap gap-3" style={{ '--d': 3 }}>
              <Button to="/products" className="shadow-neon">
                View My Products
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

        <AtAGlance />
      </Container>

      <Ticker />

      <Container>
        <section className="pt-16 md:pt-24" aria-labelledby="selected-work">
          <SectionHeading
            id="selected-work"
            eyebrow="01 / Work"
            className="reveal-scroll"
            aside={
              <Link
                viewTransition
                to="/products"
                className="group inline-flex items-center gap-2 py-1 text-[15px] font-semibold text-accent hover:text-accent-dark"
              >
                View all {projects.length} products
                <FiArrowRight className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            }
          >
            Featured Products
          </SectionHeading>

          <div className="mt-8 grid gap-5 md:mt-10 md:grid-cols-2 lg:gap-6">
            {featured.map((project, i) => (
              <ProjectCard
                key={project.slug}
                project={project}
                className="reveal-scroll"
                style={{ '--d': i % 2 }}
              />
            ))}
            {/* an odd one out gets a partner, so the row stays even */}
            {featured.length % 2 === 1 && (
              <CustomProjectCard
                title="Your project could be next."
                className="reveal-scroll"
                style={{ '--d': 1 }}
              />
            )}
          </div>
        </section>

        <ServiceRows />

        <Achievements />

        <CtaPanel />
      </Container>
    </>
  );
}
