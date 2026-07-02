import { FILTERS, FILTER_LABELS } from '../utils/constants'

/**
 * FilterBar
 * Segmented control for switching between All / Active / Completed,
 * each tab annotated with its live count.
 */
export default function FilterBar({ activeFilter, onChange, counts }) {
  const countFor = (filter) => {
    if (filter === FILTERS.ACTIVE) return counts.active
    if (filter === FILTERS.COMPLETED) return counts.completed
    return counts.total
  }

  return (
    <div
      role="tablist"
      aria-label="Filter tasks"
      className="flex gap-1 rounded-xl surface p-1 shadow-soft"
    >
      {Object.values(FILTERS).map((filter) => {
        const isActive = filter === activeFilter
        return (
          <button
            key={filter}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(filter)}
            className={`flex-1 rounded-lg px-2.5 py-2 text-xs sm:text-sm font-medium
                        transition-all duration-150
                        ${
                          isActive
                            ? 'bg-amber-500 text-white shadow-soft'
                            : 'text-ink-500 dark:text-ink-300 hover:bg-ink-50 dark:hover:bg-ink-700'
                        }`}
          >
            {FILTER_LABELS[filter]}
            <span
              className={`ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] font-semibold
                          ${
                            isActive
                              ? 'bg-white/25 text-white'
                              : 'bg-ink-100 text-ink-400 dark:bg-ink-700 dark:text-ink-400'
                          }`}
            >
              {countFor(filter)}
            </span>
          </button>
        )
      })}
    </div>
  )
}
