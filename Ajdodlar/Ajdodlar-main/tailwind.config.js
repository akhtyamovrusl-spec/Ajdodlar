/** @type {import('tailwindcss').Config} */
export default {
  content: ["./app/**/*.js", "./components/**/*.js"],
  theme: {
    extend: {
      colors: {
        primary: "#d4af37",
        navy: { 900: "#0a0a0a" },
      },
      spacing: { 14: "3.5rem" },
      screens: { xs: "320px" },
    },
  },
  plugins: [],
};