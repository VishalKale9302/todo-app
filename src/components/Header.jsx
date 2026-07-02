import { FiSun, FiMoon, FiCheckSquare } from 'react-icons/fi'

/**
 * Header
 * Top bar with the app wordmark and the light/dark theme toggle.
 */
export default function Header({ theme, onToggleTheme }) {
  const isDark = theme === 'dark'

  return (
    <header className="flex items-center justify-between mb-8 sm:mb-10">
      <div className="flex items-center gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500 text-white shadow-soft">
          <FiCheckSquare className="h-5 w-5" />
        </span>
        <div>
          <h1 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-ink-900 dark:text-white">
            TaskFlow
          </h1>
          <p className="text-xs text-ink-400 dark:text-ink-400 -mt-0.5 hidden sm:block">
            Plan your day, one task at a time
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onToggleTheme}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        aria-pressed={isDark}
        className="group relative flex h-10 w-10 items-center justify-center rounded-full
                   surface shadow-soft transition-all duration-200
                   hover:scale-105 hover:border-amber-400 active:scale-95"
      >
        <FiSun
          className={`absolute h-4.5 w-4.5 text-amber-500 transition-all duration-300
            ${isDark ? 'opacity-0 -rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100'}`}
        />
        <FiMoon
          className={`absolute h-4.5 w-4.5 text-ink-300 transition-all duration-300
            ${isDark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 rotate-90 scale-50'}`}
        />
      </button>
    </header>
  )
}
