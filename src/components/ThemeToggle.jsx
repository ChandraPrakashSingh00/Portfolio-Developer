import { FiMoon, FiSun } from 'react-icons/fi';
import { setTheme, useTheme } from '../theme';

/** Pass the display class (e.g. `grid`, `hidden sm:grid`) through `className`. */
export default function ThemeToggle({ className = 'grid' }) {
  const theme = useTheme();
  const next = theme === 'dark' ? 'light' : 'dark';
  const label = next === 'dark' ? 'Switch to dark theme' : 'Switch to light theme';

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={label}
      title={label}
      className={`h-8 w-8 shrink-0 place-items-center border border-ink/25 text-[15px] text-ink transition-colors duration-200 hover:border-ink hover:text-accent ${className}`}
    >
      {theme === 'dark' ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
    </button>
  );
}
