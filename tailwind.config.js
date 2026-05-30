/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        blue: {
          primary: '#2E7FD9',
          deep: '#1B3A6B',
        },
        green: {
          garden: '#3D7A3A',
        },
        stone: '#B0A898',
        terracotta: '#C4714A',
        cream: '#F8F4EE',
        ivory: '#F5F0E8',
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        lato: ['Lato', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
