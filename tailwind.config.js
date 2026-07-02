/** @type {import('tailwindcss').Config} */
export default {
  // Enable class-based dark mode so we can toggle it manually and persist the choice
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        // Display face — used sparingly for the wordmark and section titles
        display: ['"Space Grotesk"', 'sans-serif'],
        // Body face — everything else
        sans: ['"Inter"', 'sans-serif'],
      },
      colors: {
        // Custom "TaskFlow" palette — an ink/slate base with a warm amber signal color
        ink: {
          50: '#f5f6f8',
          100: '#e8eaee',
          200: '#cfd3db',
          300: '#a7aebc',
          400: '#78829a',
          500: '#5a6377',
          600: '#454c5e',
          700: '#363c4a',
          800: '#22262f', // surface (dark mode cards)
          900: '#15171d', // background (dark mode)
          950: '#0d0e12',
        },
        amber: {
          50: '#fff8ec',
          100: '#ffedc7',
          200: '#ffd98a',
          300: '#ffbe4d',
          400: '#ffa521',
          500: '#f5860b', // primary accent
          600: '#d96906',
          700: '#b44e09',
          800: '#923d0e',
          900: '#78330f',
        },
      },
      boxShadow: {
        soft: '0 1px 2px 0 rgb(15 17 20 / 0.04), 0 4px 16px -4px rgb(15 17 20 / 0.08)',
        'soft-lg': '0 8px 30px -8px rgb(15 17 20 / 0.18)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(-4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pop-in': {
          '0%': { opacity: '0', transform: 'scale(0.94)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'check-pop': {
          '0%': { transform: 'scale(1)' },
          '40%': { transform: 'scale(1.25)' },
          '100%': { transform: 'scale(1)' },
        },
        'strike': {
          '0%': { width: '0%' },
          '100%': { width: '100%' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.25s ease-out',
        'pop-in': 'pop-in 0.18s ease-out',
        'check-pop': 'check-pop 0.28s ease-in-out',
        'strike': 'strike 0.22s ease-out forwards',
      },
    },
  },
  plugins: [],
}
