import SectionIndex from '../components/SectionIndex';
import { Container, PageHeading, SectionLabel, usePageTitle } from '../components/ui';
import { skillGroups } from '../data/portfolio';

const totalSkills = skillGroups.reduce((sum, group) => sum + group.skills.length, 0);

const groupId = (group) => `skills-${group.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
const groupNumber = (index) => String(index + 1).padStart(2, '0');
const countLabel = (count) => `${count} ${count === 1 ? 'skill' : 'skills'}`;

// `color: null` falls back to the ink colour, so black logos stay visible in the dark theme.
function SkillTile({ skill }) {
  const Icon = skill.icon;
  return (
    <li
      style={{ '--brand': skill.color ?? 'var(--color-ink)' }}
      className="group relative flex flex-col items-start gap-3 overflow-hidden border border-rule bg-paper-light/70 p-3.5 transition duration-300 hover:-translate-y-0.5 hover:border-ink/35 hover:bg-paper-light hover:shadow-[0_18px_40px_-24px_var(--brand)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:flex-row sm:items-center sm:gap-3.5 sm:p-4"
    >
      {/* brand-coloured rule that draws across the top on hover */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-(--brand) transition-transform duration-300 group-hover:scale-x-100 motion-reduce:transition-none"
      />
      <span className="grid h-10 w-10 shrink-0 place-items-center border border-rule bg-paper transition-colors duration-300 group-hover:border-(--brand)">
        <Icon aria-hidden="true" className="text-[21px] text-(--brand)" />
      </span>
      <span className="min-w-0">
        <span className="block font-display text-[17px] leading-tight text-ink">{skill.name}</span>
        {skill.kind && <span className="mt-0.5 block text-[12px] leading-snug text-muted">{skill.kind}</span>}
      </span>
    </li>
  );
}

/** One group per row: numbered heading and blurb on the left, the skill tiles on the right. */
function SkillGroup({ group, index }) {
  const id = groupId(group);
  const first = index === 0;
  return (
    <section
      id={id}
      tabIndex={-1}
      aria-labelledby={`${id}-title`}
      className={`${first ? 'reveal' : 'reveal-scroll'} grid scroll-mt-16 gap-6 border-b border-rule py-9 last:border-b-0 focus:outline-none lg:grid-cols-[260px_1fr] lg:gap-12 lg:py-12`}
      style={first ? { '--d': 4 } : undefined}
    >
      <header>
        <div className="flex items-center gap-4">
          <span
            aria-hidden="true"
            className="font-display text-[2.75rem] leading-none text-transparent [-webkit-text-stroke:1px_var(--color-accent)] opacity-80"
          >
            {groupNumber(index)}
          </span>
          <span aria-hidden="true" className="h-px flex-1 bg-rule" />
          <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-accent">
            {countLabel(group.skills.length)}
          </span>
        </div>
        <h2 id={`${id}-title`} className="mt-4 font-display text-[clamp(1.9rem,3vw,2.4rem)] leading-[1.05] text-ink">
          {group.title}
        </h2>
        {group.blurb && <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-ink-soft">{group.blurb}</p>}
      </header>

      <ul className="grid grid-cols-2 content-start gap-3 md:grid-cols-3">
        {group.skills.map((skill) => (
          <SkillTile key={skill.name} skill={skill} />
        ))}
      </ul>
    </section>
  );
}

export default function Skills() {
  usePageTitle(
    'Skills',
    'Technical skills of Chandra Prakash Singh — React, Next.js, Tailwind CSS, Node.js, Express, Python, MongoDB, MySQL, PostgreSQL, Git, Docker and more.',
  );

  return (
    <Container>
      <section className="py-10 md:py-14">
        <SectionLabel className="reveal">Skills &amp; Technologies</SectionLabel>
        <PageHeading className="reveal mt-4" style={{ '--d': 1 }}>
          My Technical Skills
        </PageHeading>
        <p className="reveal mt-4 max-w-md text-[15px] leading-relaxed text-ink-soft" style={{ '--d': 2 }}>
          I work with modern technologies to build efficient, scalable and user-friendly applications.
        </p>

        <SectionIndex
          label="Stack index"
          navLabel="Skill groups"
          summary={
            <>
              <strong className="font-semibold text-ink">{totalSkills} technologies</strong> across{' '}
              {skillGroups.length} areas
            </>
          }
          items={skillGroups.map((group) => ({
            id: groupId(group),
            title: group.title,
            meta: countLabel(group.skills.length),
          }))}
          className="reveal mt-10"
          style={{ '--d': 3 }}
        />

        <div className="mt-2">
          {skillGroups.map((group, i) => (
            <SkillGroup key={group.title} group={group} index={i} />
          ))}
        </div>

        {/* closing band, printed in reverse like the Home ticker */}
        <div className="reveal-scroll mt-10 panel-glow border-y border-neon/25 bg-panel px-5 py-6 text-white md:mt-12 md:py-7">
          {/* one line from sm up; stacked on phones so no separator is left hanging at a line end */}
          <p className="flex flex-col items-center justify-center gap-x-5 gap-y-1 text-center font-display text-[clamp(1.2rem,2.4vw,1.6rem)] leading-tight sm:flex-row">
            <span>Continuous Learning</span>
            <span aria-hidden="true" className="twinkle text-[11px] text-neon max-sm:hidden">
              ✦
            </span>
            <span>Better Solutions</span>
            <span aria-hidden="true" className="twinkle text-[11px] text-neon max-sm:hidden">
              ✦
            </span>
            <span>Growth</span>
          </p>
        </div>
      </section>
    </Container>
  );
}
