/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          dark: '#050505',
          light: '#f3f4f6',
          primary: '#00f3ff', // Cyan
          secondary: '#bc13fe', // Purple
          muted: '#9ca3af',
        }
      },
      fontFamily: {
        mono: ['Courier New', 'Courier', 'monospace'],
        sans: ['Segoe UI', 'Roboto', 'sans-serif'],
      },
      animation: {
        'glitch-1': 'glitch-anim 5s infinite linear alternate-reverse',
        'glitch-2': 'glitch-anim2 5s infinite linear alternate-reverse',
        'spin-slow': 'spin 10s linear infinite',
      },
      keyframes: {
        'glitch-anim': {
          '0%': { clip: 'rect(30px, 9999px, 10px, 0)' },
          '100%': { clip: 'rect(30px, 9999px, 10px, 0)' },
        },
        'glitch-anim2': {
          '0%': { clip: 'rect(10px, 9999px, 80px, 0)' },
          '100%': { clip: 'rect(90px, 9999px, 10px, 0)' },
        }
      }
    },
  },
  plugins: [],
}
