import Floaters from './Floaters.jsx'

const perks = [
  { icon: '🛵', title: 'Free Delivery', text: 'On orders over ₹499' },
  { icon: '🔒', title: 'Secure Payment', text: '100% protected' },
  { icon: '🎧', title: '24/7 Support', text: 'We’re here to help' },
]

export default function AppPromo() {
  return (
    <section id="app" data-reveal className="bg-white pb-16 pt-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-brand-light/70">
          <div data-parallax className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/15" />
          <Floaters
            items={[
              { emoji: '🍱', pos: 'right-[4%] top-[8%]', size: 'text-4xl', speed: 0.6, rotate: 200, x: -40 },
              { emoji: '🍛', pos: 'left-[46%] bottom-[6%]', size: 'text-4xl', speed: -0.5, rotate: -160, x: 40, hide: 'hidden lg:block' },
              { emoji: '🫓', pos: 'left-[3%] bottom-[4%]', size: 'text-3xl', speed: 0.45, rotate: 120, x: 30, hide: 'hidden sm:block' },
            ]}
          />
          <div className="relative grid items-center gap-10 p-5 sm:p-8 lg:grid-cols-[1.2fr_1fr] lg:p-12">
            <div>
              <p data-item className="eyebrow">Upcoming Our App</p>
              <h2 data-item className="mt-3 text-2xl sm:text-4xl">
                Get Exclusive Offers
                <span className="block">On The LUNCHBOX App!</span>
              </h2>
              <p data-item className="mt-4 max-w-md text-sm leading-relaxed text-ink">
                Our mobile app is on the way! Stay tuned for exclusive offers, fast delivery, and easy tracking.
              </p>
              <div data-item className="mt-7">
                <p className="inline-flex rounded-full bg-brand px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white">
                  Coming Soon
                </p>
                <form className="mt-4 flex w-full min-w-0 max-w-md flex-col gap-3 sm:flex-row" action="#" method="post">
                  <label className="sr-only" htmlFor="app-notify-email">Enter your email</label>
                  <input
                    id="app-notify-email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    autoComplete="email"
                    required
                    className="w-full min-w-0 flex-none rounded-xl border border-brand/20 bg-white px-3 py-3 text-xs text-charcoal outline-none transition placeholder:text-ink/60 focus:border-brand focus:ring-2 focus:ring-brand/20 min-[400px]:px-4 min-[400px]:text-sm sm:flex-1"
                  />
                  <button
                    type="submit"
                    className="w-full shrink-0 rounded-xl bg-charcoal px-5 py-3 text-xs font-semibold text-white transition hover:-translate-y-0.5 hover:bg-black min-[400px]:text-sm sm:w-auto"
                  >
                    Notify Me
                  </button>
                </form>
              </div>
            </div>

            <div data-phone className="mx-auto w-full max-w-56 lg:w-60 lg:max-w-none">
            <div data-item className="rounded-[2.2rem] border-[6px] border-charcoal bg-white p-3 shadow-card">
              <p className="text-[11px] text-ink">What would you like to eat today?</p>
              <div className="mt-2 rounded-xl bg-brand-light p-3">
                <p className="text-sm font-bold text-brand">50% OFF</p>
                <p className="text-[10px] text-ink">On first order</p>
                <span className="mt-2 inline-block rounded-full bg-brand px-3 py-1 text-[10px] font-semibold text-white">
                  Order Now
                </span>
              </div>
              <div className="mt-3 flex justify-between text-xl">
                <span>🍔</span><span>🍕</span><span>🍜</span><span>🥤</span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="grid h-16 place-items-center rounded-xl bg-offwhite text-3xl">🍕</div>
                <div className="grid h-16 place-items-center rounded-xl bg-offwhite text-3xl">🍝</div>
              </div>
            </div>
            </div>
          </div>
        </div>

        <ul className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-6 lg:grid-cols-3">
          {perks.map((p) => (
            <li key={p.title} data-item className="flex items-center gap-3 last:col-span-2 last:justify-self-center lg:last:col-span-1">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-light text-xl">{p.icon}</span>
              <div>
                <p className="text-sm font-semibold text-charcoal">{p.title}</p>
                <p className="text-xs text-ink">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
