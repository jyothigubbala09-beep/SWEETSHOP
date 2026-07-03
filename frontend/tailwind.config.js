/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "royal-purple": "#3C0A3B",
        "warm-gold": "#DDB743",
        "beige-gold": "#F4EFE3",
        "light-gold": "#EADBB6",
      },
      fontFamily: {
        serif: ["'Playfair Display'", "serif"],
        cinzel: ["'Cinzel'", "serif"],
        script: ["'Pinyon Script'", "cursive"],
        kannada: ["'Noto Sans Kannada'", "sans-serif"],
      },
    },
  },
  plugins: [],
}
