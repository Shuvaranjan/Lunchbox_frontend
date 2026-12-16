import image18 from '../public/images/image 18.png'
import image19 from '../public/images/image 19.png'
import image20 from '../public/images/image 20.png'
import image21 from '../public/images/image 21.png'
import image22 from '../public/images/image 22.png'
import image23 from '../public/images/image 23.png'
import rectangle from '../public/images/Rectangle.png'
import rectangle2 from '../public/images/Rectangle2.png'
import rectangle3 from '../public/images/Rectangle3.png'

const floaterImages = [
  image18,
  image19,
  image20,
  image21,
  image22,
  image23,
  rectangle,
  rectangle2,
  rectangle3,
]

const floaterNames = [
  'Image 18',
  'Image 19',
  'Image 20',
  'Image 21',
  'Image 22',
  'Image 23',
  'Rectangle',
  'Rectangle 2',
  'Rectangle 3',
]

const floaterSizes = [
  'h-6 w-6 sm:h-10 sm:w-10',
  'h-8 w-8 sm:h-14 sm:w-14',
  'h-7 w-7 sm:h-12 sm:w-12',
]

// Decorative objects that drift/rotate with scroll (animated by ScrollTrigger in App.jsx).
// speed: vertical travel (negative = drifts down), x: horizontal travel px, rotate: degrees
export default function Floaters({ items }) {
  return items.map((f, i) => (
    <span
      key={i}
      aria-label={f.name ?? floaterNames[i % floaterNames.length]}
      data-move
      data-speed={f.speed ?? 0.3}
      data-x={f.x ?? 0}
      data-rotate={f.rotate ?? 0}
      data-menu-floater={f.menu ? 'true' : undefined}
      className={`group pointer-events-none absolute z-30 ${floaterSizes[i % floaterSizes.length]} select-none rounded-full border-2 border-brand bg-white/90 p-1 shadow-[0_5px_8px_rgba(249,115,22,0.35)] transition-all duration-300 ease-out lg:pointer-events-auto lg:z-0 lg:hover:-translate-y-1 lg:hover:rotate-6 lg:hover:scale-110 lg:hover:shadow-[0_0_20px_rgba(249,115,22,0.75)] ${f.pos} ${f.hide ?? ''}`}
    >
      <img
        src={f.image ?? floaterImages[i % floaterImages.length]}
        alt={f.name ?? floaterNames[i % floaterNames.length]}
        title={f.name ?? floaterNames[i % floaterNames.length]}
        className="h-full w-full rounded-full object-contain"
      />
      <span className="pointer-events-none absolute left-1/2 top-full z-10 mt-3 -translate-x-1/2 translate-y-1 whitespace-nowrap border border-brand/70 bg-charcoal/90 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-brand-light opacity-0 shadow-[0_0_14px_rgba(249,115,22,0.45)] backdrop-blur-sm transition-all delay-75 duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
        <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-brand shadow-[0_0_7px_rgba(249,115,22,0.9)]" />
        {f.name ?? floaterNames[i % floaterNames.length]}
      </span>
    </span>
  ))
}
