/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          300: '#f5d078',
          400: '#f0c040',
          500: '#d4a017',
          600: '#b8860b',
          700: '#9a7209',
        },
        dark: {
          900: '#0a0a0a',
          800: '#111111',
          700: '#1a1a1a',
          600: '#222222',
          500: '#2a2a2a',
          400: '#333333',
        },
        chai: {
          50: '#FEF2F2',
          100: '#FDE8E8',
          400: '#f0c040',
          500: '#d4a017',
          600: '#b8860b',
          700: '#9a7209',
          800: '#7a5c07',
        }
      },
      fontFamily: {
        display: ['Georgia', 'serif'],
      }
    }
  },
  plugins: [],
}
