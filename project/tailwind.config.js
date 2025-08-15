/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        zen: {
          blue: '#0A9EDF',
          'blue-2': '#49B8E6', 
          'blue-3': '#92D1EC',
          yellow: '#E3E296',
          violet: '#9873AC',
          white: '#FFFFFF',
          bg: '#F5F5F5',
        }
      },
      fontFamily: {
        'title': ['Poppins', 'sans-serif'],
        'body': ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
};