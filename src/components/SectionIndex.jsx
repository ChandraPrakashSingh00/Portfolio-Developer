import { FiArrowDown } from 'react-icons/fi';

// Handled in JS so it doesn't add a hash entry to the history (or fight scroll restoration).
function jumpTo(e, id) {
  e.preventDefault();
  const target = document.getElementById(id);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  target?.focus({ preventScroll: true });
}

/**
 * Contents box under a page heading: one cell per section, each a jump link.
 * `items` are `{ id, title, meta }`; the target sections need a matching `id` and `tabIndex={-1}`.
 */
export default function SectionIndex({ label, summary, items, navLabel, className = '', style }) {
  return (
    <nav aria-label={navLabel} className={`border-y-[3px] border-double border-ink/85 ${className}`} style={style}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-rule py-3">
        <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-ink">{label}</p>
        <p className="text-[13.5px] text-ink-soft">{summary}</p>
      </div>
      <ol
        className="grid grid-cols-2 md:grid-cols-[repeat(var(--cols),minmax(0,1fr))]"
        style={{ '--cols': items.length }}
      >
        {items.map((item, i) => (
          <li
            key={item.id}
            className="border-rule py-4 pr-4 max-md:even:border-l max-md:even:pl-4 max-md:nth-[-n+2]:border-b md:not-first:border-l md:not-first:pl-5"
          >
            <a href={`#${item.id}`} onClick={(e) => jumpTo(e, item.id)} className="group block">
              <span className="block text-[10.5px] font-bold tracking-[0.16em] text-accent">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="mt-1 block font-display text-[19px] leading-tight text-ink transition-colors group-hover:text-accent md:text-[21px]">
                {item.title}
              </span>
              <span className="mt-1 flex items-center gap-1.5 text-[12.5px] text-muted">
                {item.meta}
                <FiArrowDown
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-y-0.5"
                />
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
