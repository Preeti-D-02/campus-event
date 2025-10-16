/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#5b6cff',
          dark: '#3e49d9',
          light: '#8a96ff'
        }
      }
    },
  },
  plugins: [],
}
