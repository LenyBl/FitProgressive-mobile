/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        fond: "#101211",
        carte: "#242A27",
        champ: "#191E1B",
        texte: "#F2F4F1",
        gris: "#A7B0AA",
        vert: "#3F6B35",
        barre: {
          DEFAULT: "#1B201D",
          bord: "#303532",
          actif: "#1F3520",
        },
      },
    },
  },
  plugins: [],
};
