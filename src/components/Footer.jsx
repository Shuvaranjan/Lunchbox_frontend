import { useState } from 'react'
import { Logo } from './Navbar.jsx'

const cols = [
  { title: 'Company', links: ['About Us', 'Careers', 'Blog', 'Press'] },
  { title: 'Support', links: ['FAQ', 'Shipping', 'Returns', 'Privacy Policy', 'Terms of Service'] },
  { title: 'For Restaurants', links: ['Partner With Us', 'Add Your Restaurant', 'Manage Orders', 'Resources'] },
]

const social = {
  Facebook: 'M14 8h3V4h-3c-2.8 0-4 1.800-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8.500c0-.3.200-.5 1-.5Z',
  Instagram: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.500-1.500a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z',
}

export default function Footer() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    if (!email) return
    setDone(true)
    setEmail('')
  }

  return (
    <footer className="bg-charcoal text-white/80">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8">
        <div className="grid gap-10 text-center sm:grid-cols-2 sm:text-left lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.4fr]">
          <div>
            <div className="flex justify-center sm:justify-start">
              <Logo light />
            </div>
            <p className="mx-auto mt-4 max-w-xs text-sm leading-relaxed sm:mx-0">
              Good food. Fast delivery. Every time you order.
            </p>
            <address className="mt-4 space-y-1 text-sm not-italic">
              <p>📞 +91 98765 43210</p>
              <p>✉️ hello@lunchbox.app</p>
              <p>📍 Kolkata, West Bengal, India</p>
            </address>
            <div className="mt-5 flex justify-center gap-3 sm:justify-start">
              {Object.entries(social).map(([name, d]) => (
                <a key={name} href="#" aria-label={name} className="grid h-9 w-9 place-items-center rounded-full bg-white/10 transition hover:bg-brand">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-white" aria-hidden="true">
                    <path d={d} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {cols.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h3 className="font-body text-sm font-semibold !text-white">{c.title}</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="transition hover:text-brand">{l}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h3 className="font-body text-sm font-semibold !text-white">Newsletter</h3>
            <p className="mt-4 text-sm">Subscribe for latest offers</p>
            <form onSubmit={submit} className="newsletter-form mx-auto mt-3 flex w-full min-w-0 max-w-sm overflow-hidden rounded-full bg-white p-1 sm:mx-0">
              <label htmlFor="nl-email" className="sr-only">Email address</label>
              <input
                id="nl-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="newsletter-input w-0 min-w-0 flex-1 bg-transparent px-3 text-sm text-charcoal outline-none placeholder:text-ink/60 sm:px-4"
              />
              <button type="submit" aria-label="Subscribe" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand text-white transition hover:bg-brand-hover">
                ➤
              </button>
            </form>
            {done && <p role="status" className="mt-2 text-xs text-brand-light">Thanks for subscribing! 🎉</p>}
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-white/60">
          © {new Date().getFullYear()} LUNCHBOX. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
