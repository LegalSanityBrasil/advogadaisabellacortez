import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#01132F",
          900: "#0A1F42",
          800: "#1B2A4A",
          700: "#24365E",
          500: "#4A6396",
        },
        ink: "#0A1F42",
        gold: {
          DEFAULT: "#C69A58",
          light: "#E6C88F",
          dim: "#A67F45",
        },
        paper: "#F8F6F1",
        mist: "#EFE9DC",
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.25em",
      },
      maxWidth: {
        container: "1200px",
      },
      boxShadow: {
        soft: "0 20px 60px -20px rgba(10, 31, 66, 0.25)",
        card: "0 10px 40px -12px rgba(10, 31, 66, 0.15)",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.8s ease forwards",
      },
    },
  },
  plugins: [],
};

export default config;
