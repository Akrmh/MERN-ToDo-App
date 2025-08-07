/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary" : "rgb(53 117 226 / .4)",
        "blue" : "#3575E2"
      }
    },
  },
  plugins: [],
}