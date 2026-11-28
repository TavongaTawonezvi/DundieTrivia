const defaultTheme = require('tailwindcss/defaultTheme')

// Colors are CSS variables (defined in src/assets/style.css for light and dark),
// so `bg-paper` etc. switch automatically with the theme: no `dark:` duplicates needed.
// The `<alpha-value>` placeholder keeps opacity modifiers like `bg-ink/80` working.
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./public/index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: token('paper'), // page background: the desk
        sheet: token('sheet'), // cards: a sheet of copy paper
        manila: token('manila'), // folder tabs and headers
        ink: {
          DEFAULT: token('ink'),
          muted: token('ink-muted'),
        },
        rule: token('rule'), // borders and divider lines
        stamp: token('stamp'), // red rubber stamp: wrong / time's up
        approve: token('approve'), // green stamp: correct
        highlighter: token('highlighter'),
        sticky: token('sticky'), // sticky-note yellow
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', ...defaultTheme.fontFamily.sans],
        mono: ['"Courier Prime"', ...defaultTheme.fontFamily.mono],
      },
      keyframes: {
        stamp: {
          '0%': { opacity: '0', transform: 'scale(1.8)' },
          '60%': { opacity: '1', transform: 'scale(0.94)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        stamp: 'stamp 0.25s ease-out both',
      },
    },
  },
  plugins: [],
}
