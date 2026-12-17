import { FiCode } from 'react-icons/fi';
import heroPortrait from '../assets/hero-portrait.webp';
import { experience, profile, skillGroups } from '../data/portfolio';

const currentRole = experience.find((job) => job.current);
const allSkills = skillGroups.flatMap((group) => group.skills);
const stack = ['React', 'Next.js', 'Node.js', 'MongoDB']
  .map((name) => allSkills.find((skill) => skill.name === name))
  .filter(Boolean);

/** A small glass card resting on the portrait; it rises in, then bobs gently. */
function FloatingBadge({ className = '', delay, float = 0, children }) {
  return (
    <div className={`reveal absolute z-10 ${className}`} style={{ '--d': delay }}>
      <div
        className="float-y flex items-center gap-2.5 rounded-2xl border border-neon/30 bg-paper/75 py-2.5 pr-4 pl-2.5 shadow-[0_18px_40px_-16px_rgb(0_0_0/0.95)] backdrop-blur-md sm:gap-3 sm:py-3 sm:pl-3"
        style={{ '--float-delay': `${float}s` }}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * The portrait seen through a wide slash, followed by a solid and an outlined one: the "///"
 * of the brand. Each slab leans 12°; the photo inside leans back by the same angle to stay upright.
 * A lime scan line passes over the photo now and then, and two cards float on top of it:
 * the current role and the core stack.
 */
export default function HeroPortrait({ name, className = '' }) {
  const slab = 'h-full -skew-x-12 rounded-[clamp(20px,2.4vw,34px)]';
  return (
    <div className={`group relative isolate aspect-square w-full ${className}`}>
      {/* soft lime light behind the slashes */}
      <span
        aria-hidden="true"
        className="absolute inset-[6%] -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(184_255_0/0.16),transparent)]"
      />

      <div className="flex h-full w-full justify-center gap-[3.5%] px-[10.6%]">
        <div className="slash-in h-full w-[76%]" style={{ '--from': '70px', '--d': 1 }}>
          <div className={`${slab} relative overflow-hidden bg-paper-light ring-1 ring-neon/25`}>
            <img
              src={heroPortrait}
              alt={`Portrait of ${name}`}
              width="1023"
              height="1364"
              fetchPriority="high"
              decoding="async"
              className="absolute top-0 left-1/2 h-full w-[138%] max-w-none -translate-x-1/2 skew-x-12 object-cover object-[50%_12%] transition-[scale] duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
            />
            {/* darkens the foot of the photo so the cards stay legible */}
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-paper/70 to-transparent" />
            <span aria-hidden="true" className="portrait-scan" />
          </div>
        </div>
        <div className="slash-in h-full w-[11%]" style={{ '--from': '-90px', '--d': 2 }}>
          <div className={`${slab} bg-neon shadow-[0_0_60px_-12px_var(--color-neon)] transition-shadow duration-500 group-hover:shadow-[0_0_80px_-6px_var(--color-neon)]`} />
        </div>
        <div className="slash-in h-full w-[6%]" style={{ '--from': '70px', '--d': 3 }}>
          <div className={`${slab} border-2 border-line`} />
        </div>
      </div>

      <FloatingBadge className="top-[47%] left-0 lg:-left-4" delay={5}>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-neon text-[17px] text-night sm:h-10 sm:w-10 sm:text-[19px]">
          <FiCode aria-hidden="true" />
        </span>
        <span className="leading-tight">
          <span className="block text-[14px] font-semibold sm:text-[15px]">{currentRole?.role ?? profile.role}</span>
          <span className="mt-0.5 block text-[12px] text-ink-soft sm:text-[13px]">{profile.location}</span>
        </span>
      </FloatingBadge>

      <FloatingBadge className="right-0 bottom-[5%]" delay={6} float={-3}>
        <ul aria-label="Core stack" className="flex -space-x-2">
          {stack.map(({ name: skill, icon: Icon, color }) => (
            <li
              key={skill}
              title={skill}
              className="grid h-8 w-8 place-items-center rounded-full border border-neon/30 bg-paper-light text-[15px] sm:h-9 sm:w-9 sm:text-[16px]"
              style={{ color: color ?? 'var(--color-ink)' }}
            >
              <Icon aria-hidden="true" />
              <span className="sr-only">{skill}</span>
            </li>
          ))}
        </ul>
        <span className="leading-tight">
          <span className="block text-[14px] font-semibold sm:text-[15px]">{allSkills.length}+ tools</span>
          <span className="mt-0.5 block text-[12px] text-ink-soft sm:text-[13px]">in my stack</span>
        </span>
      </FloatingBadge>
    </div>
  );
}
