/** Minimal browser window chrome around a project screenshot. */
export default function BrowserFrame({ children, className = '' }) {
  const dot = 'h-2.5 w-2.5 rounded-full';
  return (
    <div className={`overflow-hidden border border-rule bg-paper-light ${className}`}>
      <div aria-hidden="true" className="flex h-9 items-center gap-2 px-4 md:h-11 md:px-5">
        <span className={`${dot} bg-neon`} />
        <span className={`${dot} bg-neon/50`} />
        <span className={`${dot} bg-neon/25`} />
      </div>
      {children}
    </div>
  );
}
