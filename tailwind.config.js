/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        detroit: {
          blue: '#002D72',
          gold: '#FDB913',
          green: '#34C759',
        }
      }
    },
  },
  plugins: [],
}
