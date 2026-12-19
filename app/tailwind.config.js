/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class", // Enable dark mode with class
  theme: {
    extend: {
      colors: {
        navy: {
          900: "#06173d",
          800: "#0a2a6b",
          700: "#0d3a94",
        },
      },
    },
  },
  plugins: [],
};