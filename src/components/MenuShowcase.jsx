import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Img from './Img.jsx'
import Floaters from './Floaters.jsx'

const u = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`

const items = [
  {
    name: 'Veggie Supreme Pizza',
    description: 'Roasted vegetables, mozzarella and our signature tomato sauce.',
    cat: 'Pizza',
    price: 7.49,
    old: 9.49,
    rating: 4.8,
    reviews: 320,
    img: u('photo-1513104890138-7c749659a591'),
    emoji: '🍕',
  },
  {
    name: 'Thai Basil Noodles',
    description: 'Wok-tossed noodles with garden vegetables and fragrant Thai basil.',
    cat: 'Asian',
    price: 6.59,
    rating: 4.7,
    reviews: 210,
    img: u('photo-1569718212165-3a8278d5f624'),
    emoji: '🍜',
  },
  {
    name: 'LUNCHBOX Chicken Burger',
    description: 'Crispy chicken, fresh lettuce and a creamy house-made sauce.',
    cat: 'Burgers',
    price: 5.49,
    old: 6.49,
    rating: 4.9,
    reviews: 410,
    img: u('photo-1568901346375-23c9450c58cd'),
    emoji: '🍔',
  },
  {
    name: 'Classic Cheeseburger',
    description: 'Juicy grilled beef, melted cheese and crunchy fresh toppings.',
    cat: 'Burgers',
    price: 4.99,
    rating: 4.6,
    reviews: 180,
    img: u('photo-1550547660-d9450f859349'),
    emoji: '🍔',
  },
  {
    name: 'Margherita Pizza',
    description: 'A timeless favorite with basil, mozzarella and ripe tomatoes.',
    cat: 'Pizza',
    price: 6.99,
    rating: 4.7,
    reviews: 260,
    img: u('photo-1574071318508-1cdbab80d002'),
    emoji: '🍕',
  },
  {
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with a rich, gooey center.',
    cat: 'Desserts',
    price: 3.99,
    old: 4.49,
    rating: 4.9,
    reviews: 150,
    img: u('photo-1624353365286-3f8d62daad51'),
    emoji: '🍰',
  },
  {
    name: 'Fresh Mango Smoothie',
    description: 'A chilled, creamy blend of ripe mangoes and fresh fruit.',
    cat: 'Drinks',
    price: 2.99,
    rating: 4.5,
    reviews: 95,
    img: u('photo-1623065422902-30a2d299bbe4'),
    emoji: '🥤',
  },
  {
    name: 'Sushi Platter',
    description: 'A colorful selection of fresh rolls made for sharing.',
    cat: 'Asian',
    price: 9.99,
    rating: 4.8,
    reviews: 140,
    img: u('photo-1579871494447-9811cf80d66c'),
    emoji: '🍣',
  },
]

const slideVariants = {
  active: { x: '-50%', scale: 1, opacity: 1, zIndex: 2 },
  previous: { x: '-154%', scale: 0.72, opacity: 0.42, zIndex: 1 },
  next: { x: '54%', scale: 0.72, opacity: 0.42, zIndex: 1 },
}

export default function MenuShowcase() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [search, setSearch] = useState('')

  const visible = items.filter((item) => {
    const term = search.toLowerCase()
    return !term || item.name.toLowerCase().includes(term) || item.cat.toLowerCase().includes(term)
  })

  useEffect(() => {
    const handleSearch = (event) => {
      setSearch(event.detail)
      setActiveIndex(0)
    }
    window.addEventListener('lunchbox:search', handleSearch)
    return () => window.removeEventListener('lunchbox:search', handleSearch)
  }, [])

  useEffect(() => {
    setActiveIndex((index) => Math.min(index, Math.max(visible.length - 1, 0)))
  }, [search, visible.length])

  const changeSlide = (step) => {
    if (visible.length < 2) return
    setActiveIndex((index) => (index + step + visible.length) % visible.length)
  }

  const getSlideState = (index) => {
    if (index === activeIndex) return 'active'
    if (index === (activeIndex - 1 + visible.length) % visible.length) return 'previous'
    return 'next'
  }

  return (
    <section id="menu" data-reveal className="relative overflow-hidden bg-white py-20">
      <Floaters
        items={[
          { emoji: '🍱', menu: true, pos: 'right-[3%] top-[6%]', size: 'text-5xl', speed: 1, rotate: -180, x: -80, hide: 'hidden md:block' },
          { emoji: '🥘', menu: true, pos: 'left-[1%] top-[40%]', size: 'text-4xl', speed: -0.9, rotate: 150, x: 60, hide: 'hidden xl:block' },
          { emoji: '🍛', menu: true, pos: 'right-[1%] bottom-[8%]', size: 'text-5xl', speed: 0.85, rotate: 100, x: -60, hide: 'hidden md:block' },
        ]}
      />
      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        <div data-item className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="eyebrow">Explore Our Menu</p>
            <h2 className="mt-3 text-3xl sm:text-4xl">Tasty Food You’ll Love</h2>
            <p className="mt-4 text-sm leading-6 text-ink/75">
              Discover the dishes our customers keep coming back for, made fresh and packed with flavor.
            </p>
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="mt-4 rounded-full bg-brand-light px-3 py-1.5 text-xs font-semibold text-brand-hover transition hover:bg-brand hover:text-white"
              >
                Results for “{search}” · Clear
              </button>
            )}
          </div>
          <a href="#menu" className="btn-ghost self-start border border-beige/70 sm:self-auto">
            View Full Menu <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="mt-12">
          {visible.length ? (
            <>
              <div
                className="relative mx-auto h-[30rem] max-w-5xl overflow-hidden sm:h-[34rem] lg:h-[31rem]"
                aria-live="polite"
                aria-label="Featured food carousel"
              >
                {visible.map((item, index) => {
                  const state = getSlideState(index)
                  const isActive = state === 'active'
                  return (
                    <motion.article
                      key={item.name}
                      initial={false}
                      animate={state}
                      variants={slideVariants}
                      transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                      className={`absolute left-1/2 top-0 h-full w-[88%] max-w-3xl rounded-[2rem] bg-charcoal p-4 text-white shadow-card sm:w-[70%] sm:p-8 ${
                        isActive ? 'pointer-events-auto' : 'pointer-events-none'
                      }`}
                      aria-hidden={!isActive}
                    >
                      <div className="flex h-full flex-col items-center justify-between gap-4 sm:gap-5 lg:flex-row lg:gap-8">
                        <div className="order-2 flex-1 text-center lg:order-1 lg:text-left">
                          <span className="rounded-full bg-brand/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand-light">
                            {item.cat}
                          </span>
                          <h3 className="mt-2 font-display text-xl leading-tight !text-white sm:mt-4 sm:text-3xl">{item.name}</h3>
                          <p className="mt-2 text-sm leading-5 text-white/70 sm:mt-3 sm:leading-6">{item.description}</p>
                          <p className="mt-2 text-sm text-white/75 sm:mt-4">
                            <span className="text-amber-400">★</span> {item.rating} ({item.reviews} reviews)
                          </p>
                          <div className="mt-3 flex items-center justify-center gap-4 sm:mt-5 lg:justify-start">
                            <span className="text-xl font-bold sm:text-2xl">${item.price.toFixed(2)}</span>
                            {item.old && <span className="text-sm text-white/45 line-through">${item.old.toFixed(2)}</span>}
                            <button type="button" className="rounded-full bg-brand px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-hover">
                              Order Now
                            </button>
                          </div>
                        </div>
                        <div className="relative order-1 grid aspect-square w-32 shrink-0 place-items-center rounded-full bg-brand/20 p-3 sm:w-44 lg:order-2 lg:w-64">
                          <div className="absolute inset-0 rounded-full border border-brand/40" />
                          <Img src={item.img} alt={item.name} fallback={item.emoji} className="h-full w-full rounded-full object-cover shadow-soft transition duration-500 group-hover:scale-105" />
                        </div>
                      </div>
                    </motion.article>
                  )
                })}
              </div>

              <div data-item className="mt-6 flex flex-col items-center gap-5">
                <div className="flex items-center gap-4">
                  <button type="button" onClick={() => changeSlide(-1)} aria-label="Previous food" className="grid h-12 w-12 place-items-center rounded-full border border-beige bg-white text-xl text-charcoal transition hover:border-brand hover:bg-brand hover:text-white">
                    ←
                  </button>
                  <div className="min-w-16 text-center text-sm font-semibold text-charcoal">
                    <span className="text-brand">{String(activeIndex + 1).padStart(2, '0')}</span>
                    <span className="mx-1 text-charcoal/30">/</span>
                    {String(visible.length).padStart(2, '0')}
                  </div>
                  <button type="button" onClick={() => changeSlide(1)} aria-label="Next food" className="grid h-12 w-12 place-items-center rounded-full border border-beige bg-white text-xl text-charcoal transition hover:border-brand hover:bg-brand hover:text-white">
                    →
                  </button>
                </div>
                <div className="flex gap-2" role="tablist" aria-label="Choose a featured food">
                  {visible.map((item, index) => (
                    <button
                      key={item.name}
                      type="button"
                      role="tab"
                      aria-selected={index === activeIndex}
                      aria-label={`Show ${item.name}`}
                      onClick={() => setActiveIndex(index)}
                      className={`h-2 rounded-full transition-all ${index === activeIndex ? 'w-8 bg-brand' : 'w-2 bg-beige hover:bg-brand/60'}`}
                    />
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="rounded-3xl bg-offwhite px-6 py-16 text-center text-sm font-semibold text-charcoal/70">
              No tasty foods match your search.
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
