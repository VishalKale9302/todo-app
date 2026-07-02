import { FiSearch, FiX } from 'react-icons/fi'

/**
 * SearchBar
 * Filters the visible task list by substring match on task text.
 */
export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative mb-4">
      <FiSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-300 dark:text-ink-500" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search tasks…"
        aria-label="Search tasks"
        className="w-full rounded-xl surface py-2.5 pl-10 pr-9 text-sm
                   text-ink-900 dark:text-white placeholder-ink-300 dark:placeholder-ink-500
                   shadow-soft outline-none transition-shadow focus:shadow-soft-lg"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-300 hover:text-ink-500
                     dark:text-ink-500 dark:hover:text-ink-300 transition-colors"
        >
          <FiX className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}
