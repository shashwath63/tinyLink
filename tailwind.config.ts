import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-geist-sans)"],
        mono: ["var(--font-geist-mono)"],
      },
      colors: {
        "primary-color": "var(--primary-color)",
        "primary-hover": "var(--primary-hover)",
        "danger-color": "var(--danger-color)",
        "text-main": "var(--text-main)",
        "text-secondary": "var(--text-secondary)",
        "border-color": "var(--border-color)",
        "bg-input": "var(--bg-input)",
        "bg-main": "var(--bg-main)",
        navy: {
          50: "#f0f4f8",
          100: "#d9e2ec",
          200: "#bcccdc",
          300: "#9fb3c8",
          400: "#829ab1",
          450: "#627d98",
          500: "#486581",
          600: "#334e68",
          700: "#243b53",
          800: "#102a43",
          900: "#06152b",
        },
        accent: "var(--primary-color)",
      },
      borderRadius: {
        md: "var(--radius-md)",
      },
      transitionDuration: {
        DEFAULT: "var(--transition-speed)",
      },
      boxShadow: {
        sm: "var(--shadow-sm)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "hero-pattern": "url('/public/bg.png')",
      },
      animation: {
        "meteor-effect": "meteor 5s linear infinite",
      },
      keyframes: {
        meteor: {
          "0%": { transform: "rotate(215deg) translateX(0)", opacity: "1" },
          "70%": { opacity: "1" },
          "100%": {
            transform: "rotate(215deg) translateX(-500px)",
            opacity: "0",
          },
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
