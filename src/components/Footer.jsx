/**
 * Footer
 * Bottom summary strip: live counts plus a "Clear completed" shortcut,
 * and the page footer credit.
 */
export default function Footer({ counts, onClearCompleted }) {
  return (
    <>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-ink-400 dark:text-ink-400">
        <span>
          <strong className="font-semibold text-ink-600 dark:text-ink-200">{counts.total}</strong> total
          {' · '}
          <strong className="font-semibold text-ink-600 dark:text-ink-200">{counts.active}</strong> active
          {' · '}
          <strong className="font-semibold text-ink-600 dark:text-ink-200">{counts.completed}</strong> completed
        </span>

        {counts.completed > 0 && (
          <button
            type="button"
            onClick={onClearCompleted}
            className="font-medium text-amber-600 dark:text-amber-400 transition-colors hover:text-amber-700 dark:hover:text-amber-300"
          >
            Clear completed
          </button>
        )}
      </div>

      <footer className="mt-8 text-center text-[11px] text-ink-300 dark:text-ink-600">
        Built with React, Vite &amp; Tailwind CSS · Double-click a task to edit it
      </footer>
    </>
  )
}
