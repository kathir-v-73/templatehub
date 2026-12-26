/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Bricolage Grotesque"', 'Arial', 'sans-serif'],
        display: ['"Bricolage Grotesque"', 'Arial', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'Consolas', 'monospace'],
      },
      colors: {
        a2: {
          navy: '#1B1934',
          orange: '#FF5F2E',
          cream: '#F6F3EC',
          grey: '#5F5C72',
          lavender: '#C9C6D8',
        },
        brand: {
          50: '#fff4f0',
          100: '#ffe5dc',
          200: '#ffc8b8',
          300: '#ffa286',
          400: '#ff7a52',
          500: '#FF5F2E',
          600: '#e84c1d',
          700: '#c23a12',
          800: '#9c3114',
          900: '#1B1934',
        },
      },
    },
  },
  plugins: [],
};
