import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: { 950: "#06180f", 900: "#0a2a1b", 800: "#0e3a26", 700: "#14502f", 600: "#1b6a3f" },
        gold: { 300: "#e4cf8e", 400: "#d0b568", 500: "#c09a45", 600: "#a47f33", 700: "#85641f" },
        ivory: { 50: "#fbf9f3", 100: "#f6f2e7", 200: "#ece5d2" },
        ink: { DEFAULT: "#16221b", soft: "#44524a" },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: { page: "76rem" },
    },
  },
  plugins: [],
};
export default config;
