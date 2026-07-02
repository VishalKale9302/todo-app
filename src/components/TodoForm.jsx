import { useState } from 'react'
import { FiPlus } from 'react-icons/fi'

/**
 * TodoForm
 * Controlled input + submit button for creating a new task.
 * Prevents empty (or whitespace-only) submissions and surfaces
 * a brief inline validation message instead of failing silently.
 */
export default function TodoForm({ onAdd }) {
  const [text, setText] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = text.trim()

    if (!trimmed) {
      setError('Type something before adding a task.')
      return
    }

    onAdd(trimmed)
    setText('')
    setError('')
  }

  const handleChange = (e) => {
    setText(e.target.value)
    if (error) setError('') // clear the warning as soon as the user starts fixing it
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mb-5">
      <div
        className={`flex items-center gap-2 rounded-2xl surface p-2 shadow-soft
                    transition-shadow focus-within:shadow-soft-lg
                    ${error ? 'ring-2 ring-red-400' : ''}`}
      >
        <input
          type="text"
          value={text}
          onChange={handleChange}
          placeholder="Add a new task…"
          aria-label="New task"
          aria-invalid={!!error}
          aria-describedby={error ? 'todo-form-error' : undefined}
          className="flex-1 bg-transparent px-3 py-2 text-sm sm:text-base
                     text-ink-900 dark:text-white placeholder-ink-300 dark:placeholder-ink-500
                     outline-none"
        />
        <button
          type="submit"
          className="flex shrink-0 items-center gap-1.5 rounded-xl bg-amber-500
                     px-4 py-2.5 text-sm font-semibold text-white shadow-soft
                     transition-all duration-150 hover:bg-amber-600 active:scale-95"
        >
          <FiPlus className="h-4 w-4" />
          <span className="hidden sm:inline">Add</span>
        </button>
      </div>
      {error && (
        <p id="todo-form-error" role="alert" className="mt-1.5 pl-2 text-xs text-red-500 animate-fade-in">
          {error}
        </p>
      )}
    </form>
  )
}
