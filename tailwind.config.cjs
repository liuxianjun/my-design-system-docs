// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  // content: ['./src/**/*.{js,jsx,ts,tsx}'],
  content: [
    "./src/**/*.{js,jsx,ts,tsx,md}",
    "./docs/**/*.{js,jsx,ts,tsx,md}",
    "./.dumi/**/*.{js,jsx,ts,tsx,md}",
  ],
  theme: {
    extend: {}
  },
  plugins: []
}
