/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        taupe: '#CFC3B6',
        sand: '#E7DDD2',
        ivory: '#F7F3EE',
        ink: '#1A1816',
        stone: '#6A645E',
        line: '#D8CFC4',
        champagne: '#C9A87C',
      },
      fontFamily: {
        sans: ['Manrope', 'DM Sans', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 10px 40px rgba(26,24,22,0.08)',
        card: '0 18px 50px rgba(26,24,22,0.12)',
      },
      letterSpacing: {
        luxe: '0.22em',
      },
    },
  },
  plugins: [],
}
