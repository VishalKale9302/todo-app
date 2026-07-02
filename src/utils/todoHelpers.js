import { FILTERS } from './constants'

/**
 * Generates a reasonably unique id for a new task.
 * Uses crypto.randomUUID when available, falls back otherwise.
 */
export function generateId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

/**
 * Applies the active filter (all/active/completed) then the
 * search query (case-insensitive substring match on the task text).
 *
 * @param {Array} tasks
 * @param {string} filter - one of FILTERS
 * @param {string} query - search text
 */
export function getVisibleTasks(tasks, filter, query) {
  let result = tasks

  if (filter === FILTERS.ACTIVE) {
    result = result.filter((task) => !task.completed)
  } else if (filter === FILTERS.COMPLETED) {
    result = result.filter((task) => task.completed)
  }

  const trimmedQuery = query.trim().toLowerCase()
  if (trimmedQuery) {
    result = result.filter((task) => task.text.toLowerCase().includes(trimmedQuery))
  }

  return result
}

/**
 * Derives { total, active, completed } counts from the full task list
 * (counts should reflect all tasks, not just the filtered/visible ones).
 */
export function getTaskCounts(tasks) {
  const total = tasks.length
  const completed = tasks.filter((task) => task.completed).length
  return { total, completed, active: total - completed }
}
