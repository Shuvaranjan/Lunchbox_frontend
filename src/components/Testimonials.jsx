import { useState } from 'react'
import Img from './Img.jsx'
import Floaters from './Floaters.jsx'

const reviews = [
  {
    name: 'Alex Morgan',
    rating: 5,
    text: 'Our lunch always shows up hot and exactly on time. The Thai noodles are now a weekly ritual at the office.',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=70',
  },
  {
    name: 'Rohan Das',
    rating: 5,
    text: 'Great variety and the app is super easy to use. Tracking the rider live takes all the guesswork out.',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=70',
  },
  {
    name: 'Priya Sen',
    rating: 4,
    text: 'Fresh ingredients and generous portions. The first-order discount sold me, the quality kept me.',
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&q=70',
  },
]

export default function Testimonials() {
  const [i, setI] = useState(0)
  const r = reviews[i]
  const go = (d) => setI((i + d + reviews.length) % reviews.length)

  return (
    <section id="reviews" data-reveal className="relative overflow-hidden bg-offwhite/60 py-20">
      <Floaters
        items={[
          { emoji: '🍱', pos: 'left-[3%] top-[8%]', size: 'text-4xl', speed: 0.6, rotate: 160, x: 40 },
          { emoji: '🫓', pos: 'right-[5%] top-[14%]', size: 'text-5xl', speed: -0.5, rotate: -200, x: -50 },
          { emoji: '🥘', pos: 'right-[8%] bottom-[8%]', size: 'text-4xl', speed: 0.5, rotate: 180, x: 30, hide: 'hidden sm:block' },
        ]}
      />
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2">
        <div data-item className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-0 -z-0 translate-x-4 translate-y-4 rounded-[3rem] bg-brand" />
          <div className="relative aspect-square overflow-hidden rounded-[3rem] bg-brand-light">
            <Img
              src="https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&h=800&q=80"
              alt="Bengali-style meal with rice and curries"
              fallback="🍛"
              className="h-full w-full"
            />
          </div>
          <div className="absolute -bottom-5 left-6 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-card">
            <div>
              <p className="text-[11px] text-ink">Our Happy Customers</p>
              <p className="text-sm font-bold text-charcoal">12K+</p>
            </div>
            <div className="flex -space-x-2">
              {reviews.map((v) => (
                <Img key={v.name} src={v.photo} alt={v.name} fallback="🙂" className="h-8 w-8 rounded-full border-2 border-white !text-sm" />
              ))}
            </div>
          </div>
        </div>

        <div>
          <p data-item className="eyebrow">What Our Customers Say</p>
          <h2 data-item className="mt-3 text-3xl sm:text-4xl">
            Loved By Thousands
            <span className="block">Of Foodies</span>
          </h2>
          <figure data-item className="mt-8 min-h-[11rem]" aria-live="polite">
            <blockquote className="text-base leading-relaxed text-ink">“{r.text}”</blockquote>
            <figcaption className="mt-5 flex items-center gap-4">
              <Img src={r.photo} alt={r.name} fallback="🙂" className="h-14 w-14 rounded-full !text-2xl" />
              <div>
                <p className="font-semibold text-charcoal">{r.name}</p>
                <p className="text-amber-400" aria-label={`${r.rating} out of 5 stars`}>
                  {'★'.repeat(r.rating)}
                  <span className="text-beige">{'★'.repeat(5 - r.rating)}</span>
                  <span className="ml-2 text-sm text-ink">{r.rating.toFixed(1)}</span>
                </p>
              </div>
            </figcaption>
          </figure>
          <div data-item className="mt-6 flex items-center gap-3">
            <button onClick={() => go(-1)} aria-label="Previous review" className="grid h-11 w-11 place-items-center rounded-full bg-white text-charcoal shadow-card transition hover:text-brand">
              ←
            </button>
            <button onClick={() => go(1)} aria-label="Next review" className="grid h-11 w-11 place-items-center rounded-full bg-brand text-white shadow-soft transition hover:bg-brand-hover">
              →
            </button>
            <div className="ml-3 flex gap-2">
              {reviews.map((_, n) => (
                <span key={n} className={`h-2 rounded-full transition-all ${n === i ? 'w-6 bg-brand' : 'w-2 bg-beige'}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
