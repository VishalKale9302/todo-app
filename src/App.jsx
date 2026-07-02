import { useState, useMemo } from 'react'
import Header from './components/Header'
import TodoForm from './components/TodoForm'
import SearchBar from './components/SearchBar'
import FilterBar from './components/FilterBar'
import TodoList from './components/TodoList'
import Footer from './components/Footer'
import ConfirmDialog from './components/ConfirmDialog'
import useLocalStorage from './hooks/useLocalStorage'
import useTheme from './hooks/useTheme'
import { FILTERS, STORAGE_KEYS } from './utils/constants'
import { generateId, getVisibleTasks, getTaskCounts } from './utils/todoHelpers'

/**
 * App
 * Top-level component. Owns the task list and all app-wide state
 * (filter, search query, theme, pending delete confirmation) and
 * passes plain data + callbacks down to presentational components.
 */
export default function App() {
  const { theme, toggleTheme } = useTheme()

  // Tasks persist to Local Storage automatically via useLocalStorage
  const [tasks, setTasks] = useLocalStorage(STORAGE_KEYS.TASKS, [])

  const [filter, setFilter] = useState(FILTERS.ALL)
  const [searchQuery, setSearchQuery] = useState('')

  // Task pending deletion — drives the confirmation dialog
  const [taskPendingDelete, setTaskPendingDelete] = useState(null)

  // --- Task operations -----------------------------------------------

  const addTask = (text) => {
    const newTask = {
      id: generateId(),
      text,
      completed: false,
      createdAt: Date.now(),
    }
    setTasks((prev) => [newTask, ...prev])
  }

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task))
    )
  }

  const editTask = (id, newText) => {
    setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, text: newText } : task)))
  }

  const requestDelete = (task) => setTaskPendingDelete(task)

  const confirmDelete = () => {
    setTasks((prev) => prev.filter((task) => task.id !== taskPendingDelete.id))
    setTaskPendingDelete(null)
  }

  const cancelDelete = () => setTaskPendingDelete(null)

  const clearCompleted = () => {
    setTasks((prev) => prev.filter((task) => !task.completed))
  }

  // --- Derived state ---------------------------------------------------

  const visibleTasks = useMemo(
    () => getVisibleTasks(tasks, filter, searchQuery),
    [tasks, filter, searchQuery]
  )
  const counts = useMemo(() => getTaskCounts(tasks), [tasks])

  return (
    <div className="min-h-screen">
      <div className="mx-auto w-full max-w-xl px-4 py-8 sm:py-12">
        <Header theme={theme} onToggleTheme={toggleTheme} />

        <main>
          <TodoForm onAdd={addTask} />
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          <FilterBar activeFilter={filter} onChange={setFilter} counts={counts} />

          <section
            aria-label="Task list"
            className="mt-4 rounded-2xl surface p-2 shadow-soft sm:p-3"
          >
            <TodoList
              tasks={visibleTasks}
              hasAnyTasks={tasks.length > 0}
              searchQuery={searchQuery}
              onToggle={toggleTask}
              onDelete={requestDelete}
              onEdit={editTask}
            />
          </section>

          <Footer counts={counts} onClearCompleted={clearCompleted} />
        </main>
      </div>

      <ConfirmDialog
        open={!!taskPendingDelete}
        title="Delete this task?"
        message={
          taskPendingDelete
            ? `"${taskPendingDelete.text}" will be permanently removed.`
            : ''
        }
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </div>
  )
}
