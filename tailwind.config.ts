import type { Config } from "tailwindcss";
export default {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx,json}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f6f9ff",
          100: "#ecf2ff",
          200: "#dae6ff",
          300: "#b9ceff",
          400: "#91aeff",
          500: "#6a8fff",
          600: "#4c6cf2",
          700: "#3a54cc",
          800: "#2e42a3",
          900: "#263781"
        },
        success: { DEFAULT: "#14b8a6" },
        warning: { DEFAULT: "#f59e0b" },
        danger: { DEFAULT: "#ef4444" }
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.06)"
      },
      borderRadius: {
        '2xl': "1rem"
      }
    }
  },
  plugins: []
} satisfies Config;
