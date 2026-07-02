import { useState, useRef, useEffect } from 'react'
import { FiCheck, FiEdit2, FiTrash2, FiX, FiCheckCircle } from 'react-icons/fi'

/**
 * TodoItem
 * Renders a single task with:
 *  - a custom checkbox toggle (completed/uncompleted)
 *  - inline editing (double-click or edit icon)
 *  - a delete button that hands off to the parent's confirmation dialog
 */
export default function TodoItem({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false)
  const [draftText, setDraftText] = useState(task.text)
  const [editError, setEditError] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus()
      inputRef.current?.select()
    }
  }, [isEditing])

  const startEdit = () => {
    setDraftText(task.text)
    setEditError('')
    setIsEditing(true)
  }

  const cancelEdit = () => {
    setIsEditing(false)
    setDraftText(task.text)
    setEditError('')
  }

  const commitEdit = () => {
    const trimmed = draftText.trim()
    if (!trimmed) {
      setEditError('Task cannot be empty.')
      return
    }
    onEdit(task.id, trimmed)
    setIsEditing(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      commitEdit()
    } else if (e.key === 'Escape') {
      cancelEdit()
    }
  }

  return (
    <li
      className="group flex items-start gap-3 rounded-xl px-3 py-3 sm:px-4
                 transition-colors duration-150 hover:bg-ink-50 dark:hover:bg-ink-700/40
                 animate-pop-in"
    >
      {/* Custom checkbox */}
      <button
        type="button"
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? 'Mark task as active' : 'Mark task as completed'}
        aria-pressed={task.completed}
        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2
                    transition-all duration-200
                    ${
                      task.completed
                        ? 'border-amber-500 bg-amber-500 animate-check-pop'
                        : 'border-ink-300 dark:border-ink-500 hover:border-amber-400'
                    }`}
      >
        {task.completed && <FiCheck className="h-3 w-3 text-white" strokeWidth={3} />}
      </button>

      {/* Text / edit field */}
      <div className="min-w-0 flex-1">
        {isEditing ? (
          <div>
            <input
              ref={inputRef}
              type="text"
              value={draftText}
              onChange={(e) => {
                setDraftText(e.target.value)
                if (editError) setEditError('')
              }}
              onKeyDown={handleKeyDown}
              onBlur={commitEdit}
              aria-label="Edit task"
              className={`w-full rounded-lg border bg-white dark:bg-ink-800 px-2.5 py-1.5 text-sm
                          text-ink-900 dark:text-white outline-none
                          ${editError ? 'border-red-400 ring-2 ring-red-300' : 'border-amber-400 ring-2 ring-amber-200 dark:ring-amber-900'}`}
            />
            {editError && (
              <p role="alert" className="mt-1 text-xs text-red-500">
                {editError}
              </p>
            )}
          </div>
        ) : (
          <p
            onDoubleClick={startEdit}
            title="Double-click to edit"
            className={`break-words text-sm sm:text-[15px] leading-snug cursor-text select-text
                        ${
                          task.completed
                            ? 'text-ink-400 dark:text-ink-500 line-through decoration-2 decoration-amber-400'
                            : 'text-ink-800 dark:text-ink-100'
                        }`}
          >
            {task.text}
          </p>
        )}
      </div>

      {/* Actions — visible on hover/focus (always visible on touch via opacity-100 sm:opacity-0) */}
      {!isEditing && (
        <div className="flex shrink-0 items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-150">
          {task.completed && (
            <span className="hidden sm:inline-flex items-center gap-1 pr-1 text-[11px] font-medium text-amber-600 dark:text-amber-400">
              <FiCheckCircle className="h-3.5 w-3.5" /> Done
            </span>
          )}
          <button
            type="button"
            onClick={startEdit}
            aria-label="Edit task"
            className="rounded-lg p-1.5 text-ink-400 transition-colors hover:bg-ink-100 hover:text-ink-700
                       dark:text-ink-400 dark:hover:bg-ink-700 dark:hover:text-white"
          >
            <FiEdit2 className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(task)}
            aria-label="Delete task"
            className="rounded-lg p-1.5 text-ink-400 transition-colors hover:bg-red-50 hover:text-red-500
                       dark:hover:bg-red-500/10 dark:hover:text-red-400"
          >
            <FiTrash2 className="h-4 w-4" />
          </button>
        </div>
      )}

      {isEditing && (
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={commitEdit}
            aria-label="Save changes"
            className="rounded-lg p-1.5 text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-500/10"
          >
            <FiCheck className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={cancelEdit}
            aria-label="Cancel editing"
            className="rounded-lg p-1.5 text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-700"
          >
            <FiX className="h-4 w-4" />
          </button>
        </div>
      )}
    </li>
  )
}
