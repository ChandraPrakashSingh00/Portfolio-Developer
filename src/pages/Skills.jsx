import { Container, PageHeading, SlashList, usePageTitle } from '../components/ui';
import { skillGroups } from '../data/portfolio';

const totalSkills = skillGroups.reduce((sum, group) => sum + group.skills.length, 0);

/*
 * The two six-skill groups run the full width with their write-up beside the list; the smaller
 * two share a row, so panels side by side always hold the same number of rows.
 */
const wide = {
  panel: 'lg:col-span-2 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)] lg:gap-x-10',
  grid: 'lg:mt-0 lg:grid-cols-3',
};
const half = { panel: '', grid: '' };
const layouts = [wide, half, half, wide];

function SkillItem({ skill }) {
  const Icon = skill.icon;
  return (
    <li style={{ '--brand': skill.color ?? 'var(--color-ink)' }} className="group flex items-center gap-4 max-sm:flex-col max-sm:items-start max-sm:gap-3">
      <span className="grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-[color-mix(in_oklab,var(--brand)_16%,transparent)] text-[24px] text-[color-mix(in_oklab,var(--brand)_82%,white)] transition-transform duration-300 group-hover:-rotate-12 motion-reduce:transition-none motion-reduce:group-hover:rotate-0">
        <Icon aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block text-[17px] leading-tight font-semibold">{skill.name}</span>
        {skill.kind && <span className="mt-1 block text-[15px] leading-snug text-muted">{skill.kind}</span>}
      </span>
    </li>
  );
}

function SkillPanel({ group, index }) {
  const { panel, grid } = layouts[index % layouts.length];
  const titleId = `skills-${index}`;
  return (
    <section
      aria-labelledby={titleId}
      className={`${index < 2 ? 'reveal' : 'reveal-scroll'} neon-card p-6 sm:p-9 ${panel}`}
      style={{ '--d': index < 2 ? index + 2 : index % 2 }}
    >
      <div>
        <h2 id={titleId} className="font-display text-[clamp(1.6rem,2.6vw,2.1rem)] leading-tight font-bold tracking-[-0.025em]">
          {group.title}
        </h2>
        {group.blurb && <p className="mt-2 max-w-[46ch] text-[16px] leading-relaxed text-ink-soft">{group.blurb}</p>}
      </div>
      <ul className={`mt-8 grid grid-cols-2 content-center gap-x-5 gap-y-7 sm:gap-x-6 ${grid}`}>
        {group.skills.map((skill) => (
          <SkillItem key={skill.name} skill={skill} />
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
      <section className="pt-10 pb-12 md:pt-16">
        <PageHeading className="reveal">My Technical Skills</PageHeading>
        <p className="reveal mt-6 max-w-[56ch] text-[17px] leading-relaxed text-ink-soft" style={{ '--d': 1 }}>
          I work with modern technologies to build efficient, scalable and user-friendly applications:{' '}
          <strong className="font-semibold text-ink">
            {totalSkills} technologies across {skillGroups.length} areas
          </strong>
          .
        </p>

        <div className="mt-10 grid gap-5 md:mt-14 lg:grid-cols-2 lg:gap-6">
          {skillGroups.map((group, i) => (
            <SkillPanel key={group.title} group={group} index={i} />
          ))}
        </div>

        <SlashList
          items={['Continuous Learning', 'Better Solutions', 'Growth']}
          className="reveal-scroll mt-16 font-display text-[clamp(1.35rem,3.2vw,2.5rem)] font-bold tracking-[-0.025em] md:mt-24"
        />
      </section>
    </Container>
  );
}
