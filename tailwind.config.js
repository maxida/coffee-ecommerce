/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        coffee: {
          900: '#1c1614', // Fondo oscuro premium
          800: '#2b211e', // Tarjetas
          500: '#c5a059', // Acentos dorados/crema
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'], // Para títulos elegantes
      }
    },
  },
  plugins: [],
}