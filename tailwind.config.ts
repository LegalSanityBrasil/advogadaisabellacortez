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
          950: "#101A30",
          900: "#1B2A4A",
          800: "#24365E",
          700: "#2E4474",
          500: "#4A6396",
        },
        ink: "#1B2A4A",
        gold: {
          DEFAULT: "#C9A86A",
          light: "#E3CD9E",
          dim: "#A8894F",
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
        soft: "0 20px 60px -20px rgba(27, 42, 74, 0.25)",
        card: "0 10px 40px -12px rgba(27, 42, 74, 0.15)",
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
