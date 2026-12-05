import { Link } from 'react-router-dom';
import { FiArrowRight, FiMail, FiMessageCircle } from 'react-icons/fi';
import { Button, Container, SectionLabel, usePageTitle } from '../components/ui';
import ProjectCard, { ProjectMini } from '../components/ProjectCard';
import Ticker from '../components/Ticker';
import HeroPortrait from '../components/HeroPortrait';
import Achievements from '../components/Achievements';
import { profile, projects, stats } from '../data/portfolio';

export default function Home() {
  usePageTitle();

  return (
    <>
      <Container>
        <section className="grid items-end gap-6 md:grid-cols-[1.12fr_0.88fr] lg:gap-10">
          <div className="pt-10 md:pt-14 md:pb-14">
            <SectionLabel className="reveal">Hi, I&apos;m Chandra</SectionLabel>

            <h1
              className="reveal mt-4 font-display text-[clamp(2.5rem,4.4vw,3.85rem)] leading-[1.04] tracking-[-0.015em]"
              style={{ '--d': 1 }}
            >
              Software Developer Building <span className="shine-text">Digital Experiences.</span>
            </h1>

            <p className="reveal mt-6 max-w-120 text-[15px] leading-relaxed text-ink-soft md:text-base" style={{ '--d': 2 }}>
              I&apos;m {profile.name}, a passionate software developer focused on creating modern, scalable and
              user-friendly web applications. I love solving real-world problems with clean code and creative ideas.
            </p>

            {/* always side by side: equal halves with short labels on phones, tighter halves on tablets */}
            <div
              className="reveal mt-8 grid grid-cols-2 gap-3 sm:flex sm:gap-4 md:grid md:gap-3 lg:flex lg:gap-4"
              style={{ '--d': 3 }}
            >
              <Button
                to="/projects"
                className="whitespace-nowrap max-sm:gap-2 max-sm:px-3 max-sm:text-[12.5px] md:max-lg:gap-2 md:max-lg:px-3"
              >
                <span className="sm:hidden">View Projects</span>
                <span className="hidden sm:inline">View My Projects</span>
                <FiArrowRight aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-0.5" />
              </Button>
              <Button
                to="/contact"
                variant="outline"
                className="whitespace-nowrap max-sm:gap-2 max-sm:px-3 max-sm:text-[12.5px] md:max-lg:gap-2 md:max-lg:px-3"
              >
                Let&apos;s Talk
                <FiMessageCircle
                  aria-hidden="true"
                  className="shrink-0 transition-transform group-hover:-translate-y-0.5"
                />
              </Button>
            </div>

            <dl
              className="reveal mt-12 grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-4 md:mt-14 md:grid-cols-2 lg:grid-cols-4"
              style={{ '--d': 4 }}
            >
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1.5 text-xs text-ink-soft">{stat.label}</dt>
                  <dd className="font-display text-[2.4rem] leading-none text-accent">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <HeroPortrait
            name={profile.name}
            subtitle={profile.location}
            className="reveal mx-auto mb-8 max-w-105 md:mt-8 md:mr-0 md:mb-10 md:max-w-117.5"
            style={{ '--d': 2 }}
          />
        </section>
      </Container>

      <Ticker />

      <Container>
        <section className="py-14 md:py-20" aria-labelledby="selected-work">
          <div className="reveal-scroll flex flex-wrap items-end justify-between gap-4">
            <div>
              <SectionLabel>Selected Work</SectionLabel>
              <h2 id="selected-work" className="mt-3 font-display text-[clamp(2rem,3.6vw,2.75rem)] leading-tight">
                Featured Projects
              </h2>
            </div>
            <Link
              to="/projects"
              className="group inline-flex items-center gap-1.5 text-[13px] font-semibold text-accent hover:text-accent-dark"
            >
              View all {projects.length} projects
              <FiArrowRight className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>

          {/* front-page layout: the lead project, with the next three as sidebar headlines */}
          <div className="mt-8 grid gap-5 lg:grid-cols-[1.3fr_1fr] lg:gap-6">
            <ProjectCard project={projects[0]} index={0} headingLevel="h3" className="reveal-scroll" />
            <div className="grid gap-4 lg:grid-rows-3">
              {projects.slice(1, 4).map((project, i) => (
                <ProjectMini
                  key={project.slug}
                  project={project}
                  index={i + 1}
                  className="reveal-scroll"
                  style={{ '--d': i + 1 }}
                />
              ))}
            </div>
          </div>
        </section>

        <Achievements />

        <section
          className="reveal-scroll grid items-center gap-8 border-y-[3px] border-double border-ink/85 py-10 md:grid-cols-[1fr_auto] md:py-14"
          aria-labelledby="cta-heading"
        >
          <div>
            <SectionLabel>Get in Touch</SectionLabel>
            <h2 id="cta-heading" className="mt-3 max-w-2xl font-display text-[clamp(2rem,4vw,3.1rem)] leading-[1.08]">
              Have a project in mind? Let&apos;s build it together.
            </h2>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink-soft">
              Whether it&apos;s a new product, a website for your business or an opportunity to collaborate, I&apos;d love
              to hear about it.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 sm:gap-4">
            <Button to="/contact">
              Let&apos;s Talk <FiArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </Button>
            <Button href={`mailto:${profile.email}`} variant="outline">
              <FiMail aria-hidden="true" /> Email Me
            </Button>
          </div>
        </section>
      </Container>
    </>
  );
}
