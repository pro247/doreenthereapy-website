/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0ea5e9', // sky blue
        secondary: '#3b82f6', // deeper blue
        accent: '#e0f2fe', // light collaborating blue shade
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // modern clean font
      },
    },
  },
};
