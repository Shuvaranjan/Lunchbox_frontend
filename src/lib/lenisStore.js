// Shared handle so any component can drive Lenis (set once in App.jsx)
export const lenisRef = { current: null }

export const HEADER_OFFSET = -68

export function scrollToHash(hash) {
  const lenis = lenisRef.current
  const easing = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
  if (hash === '#' || hash === '#home') {
    lenis ? lenis.scrollTo(0, { duration: 1.4, easing }) : window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  const target = document.querySelector(hash)
  if (!target) return
  lenis
    ? lenis.scrollTo(target, { offset: HEADER_OFFSET, duration: 1.4, easing })
    : target.scrollIntoView({ behavior: 'smooth' })
}
