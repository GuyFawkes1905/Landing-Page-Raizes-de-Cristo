export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'spiritual-blue': {
          50: '#f0f9ff',
          100: '#e0f2fe',
          500: '#0ea5e9',
          700: '#0369a1',
          900: '#0c4a6e',
        },
        'spiritual-gold': {
          100: '#fef9c3',
          500: '#eab308',
          700: '#a16207',
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        serif: ['Merriweather', 'ui-serif', 'Georgia'],
        cinzel: ['"Cinzel Decorative"', 'serif'],
        pinyon: ['"Pinyon Script"', 'cursive'],
      }
    },
  },
  plugins: [],
}
