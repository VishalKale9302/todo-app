import { useEffect, useRef } from 'react'
import { FiAlertTriangle } from 'react-icons/fi'

/**
 * ConfirmDialog
 * Accessible modal used to confirm destructive actions (task deletion).
 * Closes on Escape, backdrop click, or button press.
 */
export default function ConfirmDialog({ open, title, message, onConfirm, onCancel }) {
  const confirmBtnRef = useRef(null)

  useEffect(() => {
    if (!open) return
    confirmBtnRef.current?.focus()

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onCancel()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, onCancel])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-ink-950/50 backdrop-blur-sm"
        onClick={onCancel}
        aria-hidden="true"
      />

      {/* Dialog card */}
      <div className="relative w-full max-w-sm rounded-2xl surface p-5 shadow-soft-lg animate-pop-in">
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-500 dark:bg-red-500/10 dark:text-red-400">
            <FiAlertTriangle className="h-4.5 w-4.5" />
          </span>
          <div className="min-w-0">
            <h2 id="confirm-dialog-title" className="font-display text-base font-semibold text-ink-900 dark:text-white">
              {title}
            </h2>
            <p className="mt-1 text-sm text-ink-500 dark:text-ink-300 break-words">{message}</p>
          </div>
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg px-3.5 py-2 text-sm font-medium text-ink-600 dark:text-ink-200
                       transition-colors hover:bg-ink-100 dark:hover:bg-ink-700"
          >
            Cancel
          </button>
          <button
            ref={confirmBtnRef}
            type="button"
            onClick={onConfirm}
            className="rounded-lg bg-red-500 px-3.5 py-2 text-sm font-semibold text-white
                       transition-colors hover:bg-red-600 active:scale-95"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}
