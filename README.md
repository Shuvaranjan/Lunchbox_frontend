# LUNCHBOX Landing Page

React + Tailwind CSS (v3) + GSAP ScrollTrigger + Lenis, built with Vite.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Design tokens (tailwind.config.js)

| Token | Hex | Use |
|---|---|---|
| `brand` | #F97316 | CTAs, highlights |
| `brand-hover` | #EA580C | Hover/active |
| `brand-light` | #FFEDD5 | Light backgrounds |
| `charcoal` | #1F2937 | Headings, footer |
| `ink` | #374151 | Body text |
| `offwhite` | #F2F2F2 | Section backgrounds |
| `beige` | #E6DCC6 | Soft accents |
| `warmbrown` | #7A4A1F | Secondary accents |

Fonts: **Bungee** (headings, `font-display`) and **Poppins** (body, `font-body`).

## Notes

- Food/people photos load from Unsplash; each has an emoji fallback if a URL fails. Swap in your own images in `src/components/`.
- Animations respect `prefers-reduced-motion`.
- Lenis is wired to GSAP's ticker in `src/App.jsx`; sections animate via `data-reveal` / `data-item` attributes.
- The chat widget uses the configured production webhook by default. Set `VITE_N8N_WEBHOOK_URL` to override it for another environment.
