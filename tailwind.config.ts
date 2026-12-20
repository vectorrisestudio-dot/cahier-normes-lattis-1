import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Palette relevée dans le Figma (Livre des normes)
        ardoise: "#0F172A", // Bleu Ardoise Profond
        papier: "#F8FAFC", // Papier Technique
        cobalt: "#2563EB", // Bleu cobalt du logo / des aplats
        acier: "#64748B", // Gris Acier
        brume: "#E2E8F0", // Gris bordure
        carte: "#D9D9D9", // Fond des cartes de la charte (typo, éléments graphiques)
      },
      fontFamily: {
        // Futura si elle est installée localement ; Jost (next/font) en repli géométrique.
        sans: ["Futura", '"Futura PT"', "var(--font-jost)", "Jost", "Questrial", "system-ui", "sans-serif"],
      },
      transitionTimingFunction: {
        precise: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
