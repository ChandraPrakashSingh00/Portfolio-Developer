import { HandNote } from './ui';
import heroPortrait from '../assets/hero-portrait.webp';

/**
 * Hero photo set like a newspaper print: a framed photograph with the lime orb
 * peeking out behind it and a handwritten note as its caption.
 */
export default function HeroPortrait({ name, subtitle, className = '', style }) {
  return (
    <figure className={`relative w-full ${className}`} style={style}>
      <div className="relative pr-[9%] pt-[7%]">
        <div aria-hidden="true" className="hero-sun absolute top-0 right-0 aspect-square w-[46%] rounded-full" />

        <div className="relative border border-ink/80 bg-paper-light p-2 shadow-[12px_12px_0_0_color-mix(in_oklab,var(--color-neon)_22%,transparent)] sm:p-2.5">
          <img
            src={heroPortrait}
            alt={`Portrait of ${name}`}
            width="1023"
            height="1364"
            fetchPriority="high"
            decoding="async"
            className="hero-portrait block aspect-3/4 w-full object-cover"
          />
        </div>
      </div>

      <figcaption className="mt-4 flex items-start justify-between gap-4 pr-[9%]">
        <span className="pt-1 text-[10px] font-bold uppercase leading-relaxed tracking-[0.16em] text-ink-soft sm:text-[10.5px]">
          {name}
          {subtitle && <span className="block font-semibold text-muted">{subtitle}</span>}
        </span>
        <HandNote className="shrink-0 -rotate-3 text-right text-[clamp(1.2rem,2.2vw,1.5rem)]">
          <span className="block">Better Code,</span>
          <span className="block pr-1">
            Better Tomorrow
            <svg viewBox="0 0 90 8" className="-mt-0.5 ml-auto block w-[5.2em]" fill="none" aria-hidden="true">
              <path d="M2 6 C 25 2, 55 1, 88 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </span>
        </HandNote>
      </figcaption>
    </figure>
  );
}
