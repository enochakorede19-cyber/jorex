/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0f2a5c',
        navyDark: '#0a1f45',
        soft: '#f3f4f8',
      },
    },
  },
  plugins: [],
}
