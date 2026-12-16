/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#F97316', // Primary Orange
          hover: '#EA580C', // Primary Hover
          light: '#FFEDD5', // Orange Light
        },
        charcoal: '#1F2937', // Dark Charcoal
        ink: '#374151', // Text Main
        offwhite: '#F2F2F2', // BG Offwhite
        beige: '#E6DCC6', // Warm Beige
        warmbrown: '#7A4A1F', // Warm Brown
      },
      fontFamily: {
        display: ['Bungee', 'system-ui', 'sans-serif'],
        body: ['Poppins', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(249, 115, 22, 0.35)',
        card: '0 12px 32px -12px rgba(31, 41, 55, 0.25)',
      },
    },
  },
  plugins: [],
}
