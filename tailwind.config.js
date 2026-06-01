/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: "#c9a14a",
        dark: "#0b0b0b",
      },
      fontFamily: {
        luxury: ["Montserrat", "sans-serif"],
      },
    },
  },
  plugins: [],
};
