import { useEffect, useRef, useState } from 'react'
import { AlertCircle, CheckCircle2, X } from 'lucide-react'

const DISMISS_DELAY_MS = 3000

export default function Toast({ message, type = 'success', onDismiss }) {
  const [visible, setVisible] = useState(Boolean(message))
  const timerRef = useRef(null)

  useEffect(() => {
    setVisible(Boolean(message))
    if (!message) return undefined

    timerRef.current = window.setTimeout(() => {
      timerRef.current = null
      setVisible(false)
      onDismiss?.()
    }, DISMISS_DELAY_MS)

    return () => window.clearTimeout(timerRef.current)
  }, [message, onDismiss])

  if (type !== 'success' && type !== 'error') {
    throw new Error('Toast type must be "success" or "error".')
  }

  if (!message || !visible) return null

  const isError = type === 'error'
  const Icon = isError ? AlertCircle : CheckCircle2

  const dismiss = () => {
    window.clearTimeout(timerRef.current)
    timerRef.current = null
    setVisible(false)
    onDismiss?.()
  }

  return (
    <div
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
      aria-atomic="true"
      className={`toast-banner toast-${type} fixed left-4 right-4 top-4 z-[11000] mx-auto flex max-w-md items-start gap-3 rounded-2xl border p-4 shadow-xl sm:left-auto sm:right-6 sm:top-6`}
    >
      <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
      <p className="min-w-0 flex-1 text-sm font-medium leading-5">{message}</p>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss notification"
        className="shrink-0 rounded-full p-1 opacity-70 transition hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  )
}
