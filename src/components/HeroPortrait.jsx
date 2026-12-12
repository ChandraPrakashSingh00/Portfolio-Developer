import heroPortrait from '../assets/hero-portrait.webp';

/**
 * The portrait seen through a wide slash, followed by a solid and an outlined one: the "///"
 * of the brand. Each slab leans 12°; the photo inside leans back by the same angle to stay upright.
 */
export default function HeroPortrait({ name, className = '' }) {
  const slab = 'h-full -skew-x-12 rounded-[clamp(20px,2.4vw,34px)]';
  return (
    <div className={`flex aspect-square w-full justify-center gap-[3.5%] px-[10.6%] ${className}`}>
      <div className="slash-in h-full w-[76%]" style={{ '--from': '70px', '--d': 1 }}>
        <div className={`${slab} relative overflow-hidden bg-paper-light`}>
          <img
            src={heroPortrait}
            alt={`Portrait of ${name}`}
            width="1023"
            height="1364"
            fetchPriority="high"
            decoding="async"
            className="absolute top-0 left-1/2 h-full w-[138%] max-w-none -translate-x-1/2 skew-x-12 object-cover object-[50%_12%]"
          />
        </div>
      </div>
      <div className="slash-in h-full w-[11%]" style={{ '--from': '-90px', '--d': 2 }}>
        <div className={`${slab} bg-neon shadow-[0_0_60px_-12px_var(--color-neon)]`} />
      </div>
      <div className="slash-in h-full w-[6%]" style={{ '--from': '70px', '--d': 3 }}>
        <div className={`${slab} border-2 border-line`} />
      </div>
    </div>
  );
}
