/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // custom colors (light theme only)
    },
  },
  plugins: [],
  // darkMode removed since only light theme is used
}
