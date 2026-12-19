/**
 * ToastContext — small, non-blocking notifications ("Added to cart" etc.).
 * The toast region uses aria-live so screen readers announce each message.
 */
import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { CircleCheck, CircleAlert, X } from 'lucide-react'

const ToastContext = createContext(null)
const TOAST_DURATION_MS = 3500

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const nextId = useRef(1)

  const dismissToast = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  /**
   * @param {string} message
   * @param {{ type?: 'success'|'error', action?: { label: string, to: string } }} [options]
   */
  const showToast = useCallback(
    (message, { type = 'success', action } = {}) => {
      const id = nextId.current++
      // Keep at most 3 toasts on screen.
      setToasts((current) => [...current.slice(-2), { id, message, type, action }])
      setTimeout(() => dismissToast(id), TOAST_DURATION_MS)
    },
    [dismissToast],
  )

  const value = useMemo(() => ({ showToast }), [showToast])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-4 bottom-4 z-[70] flex flex-col items-center gap-2 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:items-end"
      >
        {toasts.map((toast) => {
          const Icon = toast.type === 'error' ? CircleAlert : CircleCheck
          return (
            <div
              key={toast.id}
              role="status"
              className="pointer-events-auto flex w-full max-w-sm animate-toast-in items-center gap-3 bg-ink px-4 py-3.5 text-sm text-white shadow-lg"
            >
              <Icon
                aria-hidden="true"
                className={`size-5 shrink-0 ${toast.type === 'error' ? 'text-red-300' : 'text-accent'}`}
              />
              <p className="flex-1">{toast.message}</p>
              {toast.action && (
                <Link
                  to={toast.action.to}
                  onClick={() => dismissToast(toast.id)}
                  className="shrink-0 text-xs font-medium uppercase tracking-widest underline underline-offset-4 hover:text-accent"
                >
                  {toast.action.label}
                </Link>
              )}
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="shrink-0 p-1 text-white/70 hover:text-white"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useToast() {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast must be used inside <ToastProvider>')
  return context
}
