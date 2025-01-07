import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        // Calculator specific colors
        "calc-bg": "#000000",
        "calc-button": "#333333",
        "calc-button-hover": "#404040",
        "calc-green": "#2E8B57",
        "calc-green-hover": "#3BA76D",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;