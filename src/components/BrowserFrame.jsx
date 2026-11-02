/** Minimal browser window chrome around a project preview. `compact` slims it for thumbnails. */
export default function BrowserFrame({ children, compact = false, className = '' }) {
  const bar = compact ? 'h-3 gap-1 px-1.5' : 'h-5 gap-1.5 px-2.5 md:h-6 md:px-3';
  const dot = compact ? 'h-1 w-1' : 'h-1.5 w-1.5 md:h-2 md:w-2';
  return (
    <div
      className={`overflow-hidden border border-black/15 bg-[#0f172a] shadow-[0_22px_45px_-20px_rgba(0,0,0,0.55)] ${className}`}
    >
      <div aria-hidden="true" className={`flex items-center bg-[#111827] ${bar}`}>
        <span className={`rounded-full bg-[#ff5f57] ${dot}`} />
        <span className={`rounded-full bg-[#febc2e] ${dot}`} />
        <span className={`rounded-full bg-[#28c840] ${dot}`} />
        <span className={`ml-2 w-2/5 rounded-full bg-white/10 ${compact ? 'h-1' : 'h-2 md:h-2.5'}`} />
      </div>
      {children}
    </div>
  );
}
