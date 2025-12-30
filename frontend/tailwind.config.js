/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {colors: {
        existBlue: '#0B5FFF',
        existLight: '#EAF2FF',
        existGreen: '#8FE39A'},
  },
  plugins: [],
  }}
