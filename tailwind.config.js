/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: '#0B1E3F',
        yellow: '#FFB800',
        cream: '#F8F4ED',
        charcoal: '#1E2A3A',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        tight: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
