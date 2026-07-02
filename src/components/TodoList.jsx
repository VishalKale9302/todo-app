import TodoItem from './TodoItem'
import { FiInbox, FiSearch } from 'react-icons/fi'

/**
 * TodoList
 * Renders the filtered/searched task list, or a contextual empty state
 * when there is nothing to show.
 */
export default function TodoList({ tasks, hasAnyTasks, searchQuery, onToggle, onDelete, onEdit }) {
  if (tasks.length === 0) {
    const isSearching = searchQuery.trim().length > 0

    return (
      <div className="flex flex-col items-center justify-center gap-2 py-14 text-center animate-fade-in">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink-100 dark:bg-ink-700 text-ink-300 dark:text-ink-500">
          {isSearching ? <FiSearch className="h-5 w-5" /> : <FiInbox className="h-5 w-5" />}
        </span>
        <p className="text-sm font-medium text-ink-500 dark:text-ink-300">
          {isSearching
            ? 'No tasks match your search.'
            : hasAnyTasks
              ? 'Nothing here for this filter.'
              : 'No tasks yet — add your first one above.'}
        </p>
      </div>
    )
  }

  return (
    <ul className="flex flex-col divide-y divide-ink-100 dark:divide-ink-700 max-h-[50vh] overflow-y-auto scroll-thin">
      {tasks.map((task) => (
        <TodoItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit} />
      ))}
    </ul>
  )
}
