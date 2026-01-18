/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      "./pages/**/*.{js,ts,jsx,tsx}",   // Inclut tous les fichiers de pages Next.js
      "./components/**/*.{js,ts,jsx,tsx}", // Inclut tous les composants
    ],
    theme: {
      extend: {
        colors:{
            primary: '#5EEAD4',
            dark: "#0B0F0E"?
        }
      },  // Ici tu peux étendre le thème par défaut
    },
    plugins: [],   // Tu peux ajouter des plugins Tailwind ici
  }
  