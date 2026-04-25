/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'heading': ['Playfair Display', 'serif'],
        'body': ['Poppins', 'sans-serif'],
      },
      colors: {
        primary: '#ffffff', // White
        secondary: '#000000', // Black
        accent: '#d1d5db', // Light Gray
      },
    },
  },
  plugins: [],
}