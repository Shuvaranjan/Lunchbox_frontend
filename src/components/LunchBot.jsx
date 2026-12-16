import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Bot, Send, X } from 'lucide-react'
import lunchbotIcon from '../public/images/lunchbot.png'

const initialMessages = [
  {
    id: 0,
    role: 'bot',
    text: 'Hi! I’m LunchBot. Send me a message and it will appear here. AI replies will be connected soon.',
  },
]

export default function LunchBot() {
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const [messages, setMessages] = useState(initialMessages)
  const inputRef = useRef(null)
  const threadRef = useRef(null)
  const launcherRef = useRef(null)
  const nextMessageId = useRef(1)

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  useEffect(() => {
    if (open && threadRef.current) {
      threadRef.current.scrollTop = threadRef.current.scrollHeight
    }
  }, [messages, open])

  useEffect(() => {
    if (!open) return undefined

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        launcherRef.current?.focus()
      }
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [open])

  const sendMessage = (event) => {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return

    setMessages((current) => [
      ...current,
      { id: nextMessageId.current++, role: 'user', text },
    ])
    setDraft('')
  }

  return (
    <div className="group fixed bottom-4 right-4 z-30 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {open && (
          <motion.section
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            role="dialog"
            aria-label="LunchBot chat"
            aria-modal="false"
            className="absolute bottom-[4.75rem] right-0 flex h-[28rem] max-h-[calc(100vh-6rem)] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-3xl border border-beige/70 bg-white shadow-2xl sm:bottom-20"
          >
            <header className="flex shrink-0 items-center justify-between bg-charcoal px-4 py-3.5 text-white">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand text-white">
                  <Bot className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-semibold text-white">LunchBot</h2>
                  <p className="text-xs text-white/70">Food help, coming soon</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setOpen(false)
                  launcherRef.current?.focus()
                }}
                aria-label="Close LunchBot"
                className="grid h-9 w-9 place-items-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            <div
              ref={threadRef}
              className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-offwhite/60 p-4"
              aria-live="polite"
              aria-relevant="additions"
            >
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <p
                    className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      message.role === 'user'
                        ? 'rounded-br-md bg-brand text-white'
                        : 'rounded-bl-md bg-brand-light/70 text-charcoal'
                    }`}
                  >
                    {message.text}
                  </p>
                </div>
              ))}
            </div>

            <form onSubmit={sendMessage} className="flex shrink-0 items-end gap-2 border-t border-beige/50 bg-white p-3">
              <label htmlFor="lunchbot-message" className="sr-only">Message LunchBot</label>
              <input
                ref={inputRef}
                id="lunchbot-message"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Type a message..."
                autoComplete="off"
                className="min-w-0 flex-1 rounded-full border border-beige bg-white px-4 py-3 text-sm text-charcoal outline-none transition placeholder:text-ink/60 focus:border-brand focus:ring-2 focus:ring-brand/20"
              />
              <button
                type="submit"
                disabled={!draft.trim()}
                aria-label="Send message"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand text-white transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {!open && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-full right-0 z-10 mb-3 w-36 translate-y-1 scale-95 whitespace-normal rounded-2xl border border-brand bg-white px-3 py-2.5 text-center text-base font-semibold leading-tight text-charcoal opacity-0 shadow-card transition duration-200 ease-out group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:scale-100 group-focus-within:opacity-100"
        >
            Hello, I’m <span className="text-brand">LunchBot!</span>
            <span className="absolute -bottom-1.5 right-5 h-3 w-3 rotate-45 border-b border-r border-brand bg-white" />
        </div>
      )}

      <button
        ref={launcherRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? 'Close LunchBot' : 'Open LunchBot'}
        aria-expanded={open}
        className={`grid h-[4.25rem] w-[4.25rem] place-items-center rounded-full text-white shadow-soft transition hover:scale-105 sm:h-[4.5rem] sm:w-[4.5rem] ${
          open ? 'bg-brand hover:bg-brand-hover' : 'bg-brand-light hover:bg-brand-light lunchbot-launcher-pulse'
        }`}
      >
        {open ? <X className="h-6 w-6" /> : <img src={lunchbotIcon} alt="" className="h-[3.75rem] w-[3.75rem] object-contain sm:h-16 sm:w-16" />}
      </button>
    </div>
  )
}
