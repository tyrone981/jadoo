/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
         colors: {
        primary: '#FA7436', // orange
        secondary: '#212832', // dark blue
        accent: '#F3F3F3', // light gray
      },
   fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },

    },
  },
  plugins: [],
}
