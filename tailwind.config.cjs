/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0B2538',
        secondary: '#33566C',
        background: '#F3FBFF',
      },
      fontFamily: {
        sans: ['"Darker Grotesque"', 'sans-serif'],
        serif: ['"Crimson Pro"', 'serif'],
      },
    },
  },
  plugins: [],
};
