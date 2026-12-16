import { useEffect, useState } from 'react'
import AuthModal from './AuthModal.jsx'
import { lenisRef } from '../lib/lenisStore.js'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'How It Works', href: '#why' },
  { label: 'Offers', href: '#app' },
  { label: 'About Us', href: '#reviews' },
]

export function Logo({ light = false }) {
  return (
    <a href="#home" className="flex items-center gap-2 sm:gap-2.5">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-white shadow-soft sm:h-10 sm:w-10">
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 9h14v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V9Z" />
          <path d="M8 9V7a4 4 0 0 1 8 0v2" />
          <path d="M9 13v3M12 13v3M15 13v3" />
        </svg>
      </span>
      <span className={`font-display text-lg tracking-wide sm:text-xl ${light ? 'text-white' : 'text-charcoal'}`}>
        LUNCHBOX
      </span>
    </a>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')
  const [searchOpen, setSearchOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [authOpen, setAuthOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('lunchbox-theme') === 'dark')

  useEffect(() => {
    document.documentElement.classList.toggle('dark-theme', darkMode)
    localStorage.setItem('lunchbox-theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  useEffect(() => {
    if (!open) return undefined

    lenisRef.current?.stop()
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      lenisRef.current?.start()
    }
  }, [open])

  // Highlight the nav link of the section currently under the header
  useEffect(() => {
    const update = () => {
      // pick the section whose top is closest to (but above) the 40% line
      const passed = links
        .map((l) => ({ href: l.href, top: document.querySelector(l.href)?.getBoundingClientRect().top ?? Infinity }))
        .filter((s) => s.top <= window.innerHeight * 0.4)
        .sort((a, b) => b.top - a.top)[0]
      setActive(passed ? passed.href : '#home')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-beige/50 bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-5 md:px-8">
        <Logo />
        <nav className="hidden items-center gap-9 md:flex" aria-label="Primary">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              aria-current={active === l.href ? 'true' : undefined}
              className={`text-sm font-medium transition hover:text-brand ${active === l.href ? 'text-brand' : 'text-charcoal'}`}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          {searchOpen && (
            <form
              className="absolute right-4 top-full z-20 flex w-64 max-w-[calc(100vw-2rem)] items-center rounded-xl border border-beige bg-white px-3 py-1.5 shadow-card sm:static sm:w-auto sm:max-w-none sm:rounded-full sm:shadow-none"
              onSubmit={(e) => {
                e.preventDefault()
                const term = search.trim()
                if (!term) return
                window.dispatchEvent(new CustomEvent('lunchbox:search', { detail: term }))
                window.location.hash = 'menu'
                setSearchOpen(false)
              }}
            >
              <label htmlFor="nav-search" className="sr-only">Search menu</label>
              <input
                id="nav-search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search menu"
                autoFocus
                className="w-full bg-transparent text-sm text-charcoal outline-none placeholder:text-ink/60 sm:w-40"
              />
            </form>
          )}
          <button
            aria-label={searchOpen ? 'Close search' : 'Search menu'}
            aria-expanded={searchOpen}
            onClick={() => { setOpen(false); setSearchOpen(!searchOpen) }}
            className="p-2 text-charcoal hover:text-brand"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {searchOpen ? <path d="m6 6 12 12M18 6 6 18" /> : <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>}
            </svg>
          </button>
          <button
            type="button"
            aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-pressed={darkMode}
            onClick={() => setDarkMode((value) => !value)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-2 text-xs font-semibold transition-colors sm:gap-2 sm:px-3 ${
              darkMode
                ? 'border-charcoal bg-charcoal text-white hover:border-brand hover:text-brand-light'
                : 'border-beige bg-white text-charcoal hover:border-brand hover:text-brand'
            }`}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              {darkMode ? (
                <path d="M21 12.8A8.5 8.5 0 1 1 11.2 3 6.7 6.7 0 0 0 21 12.8Z" />
              ) : (
                <>
                  <circle cx="12" cy="12" r="3.5" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" />
                </>
              )}
            </svg>
            <span className="hidden sm:inline">Theme</span>
          </button>
          <button
            type="button"
            onClick={() => setAuthOpen(true)}
            className="btn-primary hidden !px-5 !py-2.5 text-sm sm:inline-flex"
          >
            Sign In
          </button>
          <button
            className="p-2 md:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => { setSearchOpen(false); setOpen(!open) }}
          >
            <svg viewBox="0 0 24 24" className={`h-6 w-6 text-charcoal transition-transform duration-300 motion-reduce:transition-none ${open ? 'rotate-90' : ''}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      <div
        aria-hidden={!open}
        className={`overflow-hidden transition-[max-height,opacity,transform] duration-300 ease-in-out motion-reduce:transition-none md:hidden ${
          open ? 'max-h-96 translate-y-0 opacity-100' : 'pointer-events-none max-h-0 -translate-y-2 opacity-0'
        }`}
      >
        <nav className="border-t border-beige/50 bg-white px-5 pb-4" aria-label="Mobile">
          <div className="border-b border-beige/50 pb-2">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => {
                  lenisRef.current?.start()
                  setOpen(false)
                }}
                tabIndex={open ? 0 : -1}
                className="block py-3 text-center text-sm font-medium text-charcoal"
              >
                {l.label}
              </a>
            ))}
          </div>
          <button
            type="button"
            tabIndex={open ? 0 : -1}
            onClick={() => { setOpen(false); setAuthOpen(true) }}
            className="btn-primary mx-auto mt-3 flex w-full max-w-xs justify-center text-sm"
          >
            Sign In
          </button>
        </nav>
      </div>
      </header>
      <button
        type="button"
        aria-label="Close navigation menu"
        aria-hidden={!open}
        tabIndex={-1}
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 touch-none bg-charcoal/10 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  )
}
