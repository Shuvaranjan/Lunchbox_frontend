import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Apple, Eye, EyeOff, LockKeyhole, Mail, UserRound, X } from 'lucide-react'
import { lenisRef } from '../lib/lenisStore.js'

const initialForm = { name: '', email: '', password: '', confirmPassword: '', terms: false }

export default function AuthModal({ open, onClose }) {
  const [mode, setMode] = useState('signin')
  const [form, setForm] = useState(initialForm)
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')
  const isSignUp = mode === 'signup'

  useEffect(() => {
    if (!open) return undefined

    const html = document.documentElement
    const body = document.body
    const previousHtmlOverflow = html.style.overflow
    const previousBodyOverflow = body.style.overflow
    const previousBodyPaddingRight = body.style.paddingRight
    const scrollbarWidth = window.innerWidth - html.clientWidth
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    const onAuthError = (event) => {
      setMessage(event.detail?.message || 'Authentication could not be completed.')
    }

    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('lunchbox:auth-error', onAuthError)
    lenisRef.current?.stop()
    html.style.overflow = 'hidden'
    body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('lunchbox:auth-error', onAuthError)
      lenisRef.current?.start()
      html.style.overflow = previousHtmlOverflow
      body.style.overflow = previousBodyOverflow
      body.style.paddingRight = previousBodyPaddingRight
    }
  }, [open, onClose])

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
    setMessage('')
  }

  const sendAuthRequest = (detail) => {
    setMessage(
      detail.provider === 'google' || detail.provider === 'facebook'
        ? 'Connecting to your account...'
        : 'Authentication backend is not connected yet. Connect it to continue.'
    )
    window.dispatchEvent(new CustomEvent('lunchbox:auth-request', { detail }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (isSignUp && form.password !== form.confirmPassword) {
      setMessage('Passwords do not match.')
      return
    }

    sendAuthRequest({
      mode,
      ...(isSignUp ? { name: form.name.trim() } : {}),
      email: form.email.trim().toLowerCase(),
      password: form.password,
    })
  }

  const handleProviderRequest = (provider) => {
    sendAuthRequest({ mode, provider })
  }

  const switchMode = () => {
    setMode((current) => (current === 'signup' ? 'signin' : 'signup'))
    setMessage('')
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="auth-modal-backdrop fixed inset-0 z-[9999] flex items-start justify-center overflow-y-auto overscroll-contain bg-charcoal/45 px-3 py-4 sm:px-4 sm:py-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="auth-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          <motion.section
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            layout
            transition={{ duration: 0.24, ease: 'easeOut', layout: { duration: 0.28, ease: [0.22, 1, 0.36, 1] } }}
            className="auth-modal relative my-auto w-full max-w-md rounded-3xl p-5 text-charcoal shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close authentication dialog"
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full text-charcoal/60 transition hover:bg-brand-light hover:text-brand-hover"
            >
              <X className="h-5 w-5" />
            </button>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={mode}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: 'easeInOut' }}
              >
            <div className="text-center">
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-brand text-white shadow-soft">
                <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 9h14v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V9Z" />
                  <path d="M8 9V7a4 4 0 0 1 8 0v2M9 13v3M12 13v3M15 13v3" />
                </svg>
              </div>
              <p className="mt-3 font-display tracking-wide">LUNCHBOX</p>
              <h2 id="auth-title" className="mt-4 text-2xl font-bold text-charcoal">
                {isSignUp ? 'Create Your Account' : 'Welcome Back'}
              </h2>
              <p className="mt-2 text-sm leading-6 text-ink/70">
                {isSignUp ? 'Create an account to continue.' : 'Sign in to continue to your dashboard.'}
              </p>
            </div>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              {isSignUp && (
                <label className="relative block">
                  <UserRound className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-brand" />
                  <input
                    type="text"
                    value={form.name}
                    onChange={(event) => updateField('name', event.target.value)}
                    placeholder="Full Name"
                    autoComplete="name"
                    required
                    className="auth-input"
                  />
                </label>
              )}
              <label className="relative block">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-brand" />
                <input
                  type="email"
                  value={form.email}
                  onChange={(event) => updateField('email', event.target.value)}
                  placeholder="Email Address"
                  autoComplete="email"
                  required
                  className="auth-input"
                />
              </label>
              <label className="relative block">
                <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-brand" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={(event) => updateField('password', event.target.value)}
                  placeholder="Password"
                  autoComplete={isSignUp ? 'new-password' : 'current-password'}
                  minLength={6}
                  required
                  className="auth-input pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-ink/50 transition hover:text-brand"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </label>
              {isSignUp && (
                <label className="relative block">
                  <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-brand" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={form.confirmPassword}
                    onChange={(event) => updateField('confirmPassword', event.target.value)}
                    placeholder="Confirm Password"
                    autoComplete="new-password"
                    minLength={6}
                    required
                    className="auth-input pr-12"
                  />
                </label>
              )}
              {isSignUp && (
                <label className="flex items-start gap-2 px-1 text-xs leading-5 text-ink/70">
                  <input
                    type="checkbox"
                    checked={form.terms}
                    onChange={(event) => updateField('terms', event.target.checked)}
                    required
                    className="mt-1 accent-brand"
                  />
                  <span>I agree to the Terms of Service and Privacy Policy.</span>
                </label>
              )}
              {message && <p className="text-center text-xs text-brand-hover" role="status">{message}</p>}
              <button type="submit" className="w-full rounded-full bg-brand px-5 py-3.5 text-sm font-bold text-white transition hover:bg-brand-hover hover:shadow-soft">
                {isSignUp ? 'Create Account' : 'Sign In'}
              </button>
            </form>

            <div className="my-5 flex items-center gap-3 text-xs text-ink/50">
              <span className="h-px flex-1 bg-beige" />
              <span>{isSignUp ? 'or sign up with' : 'or sign in with'}</span>
              <span className="h-px flex-1 bg-beige" />
            </div>
            <div className="flex justify-center gap-3">
              <button
                type="button"
                onClick={() => handleProviderRequest('google')}
                aria-label="Continue with Google"
                className="grid h-11 w-11 place-items-center rounded-full border border-beige bg-white transition hover:-translate-y-0.5 hover:border-brand"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                  <path fill="#4285F4" d="M21.35 12.27c0-.72-.06-1.42-.18-2.09H12v3.96h5.24a4.48 4.48 0 0 1-1.94 2.94v2.45h3.14c1.84-1.69 2.91-4.18 2.91-7.26Z" />
                  <path fill="#34A853" d="M12 21.75c2.63 0 4.84-.87 6.45-2.36l-3.14-2.45c-.87.58-1.98.92-3.31.92-2.54 0-4.69-1.72-5.46-4.03H3.3v2.53A9.74 9.74 0 0 0 12 21.75Z" />
                  <path fill="#FBBC05" d="M6.54 13.83a5.86 5.86 0 0 1 0-3.66V7.64H3.3a9.75 9.75 0 0 0 0 8.72l3.24-2.53Z" />
                  <path fill="#EA4335" d="M12 6.14c1.43 0 2.72.49 3.73 1.45l2.8-2.8C16.84 3.2 14.63 2.25 12 2.25a9.74 9.74 0 0 0-8.7 5.39l3.24 2.53C7.31 7.86 9.46 6.14 12 6.14Z" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => handleProviderRequest('apple')}
                aria-label="Continue with Apple"
                className="grid h-11 w-11 place-items-center rounded-full border border-beige bg-white text-charcoal transition hover:-translate-y-0.5 hover:border-brand"
              >
                <Apple className="h-5 w-5 fill-current" />
              </button>
              <button
                type="button"
                onClick={() => handleProviderRequest('facebook')}
                aria-label="Continue with Facebook"
                className="grid h-11 w-11 place-items-center rounded-full border border-beige bg-white transition hover:-translate-y-0.5 hover:border-brand"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                  <path fill="#1877F2" d="M24 12a12 12 0 1 0-13.88 11.85v-8.39H7.08V12h3.04V9.41c0-3 1.79-4.66 4.52-4.66 1.31 0 2.68.23 2.68.23v2.95h-1.51c-1.49 0-1.95.93-1.95 1.87V12h3.32l-.53 3.46h-2.79v8.39A12 12 0 0 0 24 12Z" />
                </svg>
              </button>
            </div>

            <p className="mt-6 text-center text-sm text-ink/70">
              {isSignUp ? 'Already have an account?' : 'New to LUNCHBOX?'}{' '}
              <button type="button" onClick={switchMode} className="font-bold text-brand-hover hover:underline">
                {isSignUp ? 'Sign In' : 'Create an Account'}
              </button>
            </p>
              </motion.div>
            </AnimatePresence>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
