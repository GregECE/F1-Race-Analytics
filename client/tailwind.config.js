/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}", // adapte selon ton dossier
  ],
  theme: {
    extend: {
      colors: {
        primary: "#e10600",
        dark: "#0d0d0d",
        accent: "#0055a4",
      },
      fontFamily: {
        orbitron: ["Orbitron", "sans-serif"],
      },
    },
  },
  plugins: [],
};
