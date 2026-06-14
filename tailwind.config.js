/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#e8f5ee',
          100: '#c3e6d2',
          200: '#9dd7b5',
          300: '#6ec296',
          400: '#3dab73',
          500: '#1A6B3C',
          600: '#155c33',
          700: '#104a28',
          800: '#0b381e',
          900: '#062613',
        }
      }
    },
  },
  plugins: [],
}
