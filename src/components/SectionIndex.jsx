// Handled in JS so it doesn't add a hash entry to the history (or fight scroll restoration).
function jumpTo(e, id) {
  e.preventDefault();
  const target = document.getElementById(id);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  target?.focus({ preventScroll: true });
}

/**
 * Row of jump links under a page heading. `items` are `{ id, title, count }`;
 * the target sections need a matching `id` and `tabIndex={-1}`.
 */
export default function SectionIndex({ items, navLabel, className = '', style }) {
  return (
    <nav aria-label={navLabel} className={className} style={style}>
      <ul className="flex flex-wrap gap-2.5">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={(e) => jumpTo(e, item.id)}
              className="inline-flex items-center gap-2.5 rounded-full border border-line px-5 py-2.5 text-[15px] font-semibold transition-colors hover:border-neon hover:bg-neon hover:text-night"
            >
              {item.title}
              <span className="font-normal opacity-70">{item.count}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
