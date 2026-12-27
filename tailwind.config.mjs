/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cocoa: '#392C2B',
        surface: '#483735',
        espresso: '#271C1B',
        strap: '#614B45',
        peach: '#FFAB85',
        coral: '#F58A68',
        cream: '#FFF9F5',
        sand: '#EADBD4',
        muted: '#CFBDB6',
        subtle: '#BFAAA1',
      },
      fontFamily: {
        display: ['"Manrope"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
