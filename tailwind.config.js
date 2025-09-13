/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'beauty-pink': {
          50: '#fef7f7',
          100: '#feeee8',
          200: '#fdd8d3',
          300: '#fbb5b2',
          400: '#f88a85',
          500: '#ef5a5a',
          600: '#dc3545',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
        },
        'beauty-beige': {
          50: '#faf9f7',
          100: '#f5f1ed',
          200: '#ebe3db',
          300: '#ddd2c4',
          400: '#cbb9a2',
          500: '#b69d7f',
          600: '#a38669',
          700: '#8a6f56',
          800: '#6f5a49',
          900: '#5a4a3e',
        },
        'beauty-lavender': {
          50: '#f8f7ff',
          100: '#f1efff',
          200: '#e6e2ff',
          300: '#d1c9ff',
          400: '#b4a4ff',
          500: '#9575ff',
          600: '#844bff',
          700: '#7432ff',
          800: '#6025e0',
          900: '#4f1db8',
        }
      },
      fontFamily: {
        'sans': ['Inter', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
}
