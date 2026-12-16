import Floaters from './Floaters.jsx'
import { CalendarCheck, Clock, Utensils } from 'lucide-react'

const features = [
  {
    icon: Utensils,
    title: '100% Homestyle Meals',
    text: "Freshly cooked with minimal oil and authentic home spices, just like Maa's kitchen.",
  },
  {
    icon: CalendarCheck,
    title: 'Flexible Meal Plans',
    text: 'Subscribe daily, weekly, or monthly with easy pause and customization options anytime.',
  },
  {
    icon: Clock,
    title: 'On-Time Hot Delivery',
    text: 'Hygienically packed in spill-proof boxes and delivered piping hot right before mealtime.',
  },
]

export default function Features() {
  return (
    <section id="why" data-reveal className="relative overflow-hidden bg-offwhite/60 py-20">
      <Floaters
        items={[
          { emoji: '🍱', pos: 'left-[5%] top-[18%]', size: 'text-5xl', speed: 0.6, rotate: 200, x: 50 },
          { emoji: '🍛', pos: 'right-[7%] top-[12%]', size: 'text-4xl', speed: -0.5, rotate: -160, x: -40 },
          { emoji: '🥘', pos: 'right-[12%] bottom-[10%]', size: 'text-4xl', speed: 0.45, rotate: 120, x: 30, hide: 'hidden sm:block' },
        ]}
      />
      <div className="relative z-10 mx-auto max-w-6xl px-5 md:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p data-item className="eyebrow">WHY LUNCHBOX</p>
          <h2 data-item className="mt-3 text-3xl leading-tight sm:text-4xl">
            HOMESTYLE GOODNESS, DELIVERED DAILY
          </h2>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="group rounded-2xl border border-brand/15 bg-white p-6 text-left opacity-100 shadow-[0_12px_30px_rgba(124,45,18,0.06)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:border-brand/40 hover:shadow-[0_20px_40px_rgba(249,115,22,0.14)] motion-reduce:transition-none"
            >
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-brand-light/70 text-brand-hover transition-colors group-hover:bg-brand group-hover:text-white">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-body text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
