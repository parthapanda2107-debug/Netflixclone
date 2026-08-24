import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "#0a0a0c",
        surface: "#121318",
        "surface-hover": "#1c1e26",
        primary: {
          DEFAULT: "#e50914",
          hover: "#f40612",
          dark: "#b80710",
        },
        accent: {
          gold: "#e5a00d",
          cyan: "#00d2ff",
        },
        muted: "#8c8d98",
        border: "#232530",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        heading: ["var(--font-outfit)", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 35px -5px rgba(229, 9, 20, 0.4)",
        "glow-subtle": "0 0 20px -3px rgba(229, 9, 20, 0.2)",
        card: "0 10px 30px -10px rgba(0, 0, 0, 0.8)",
      },
      backgroundImage: {
        "hero-gradient": "linear-gradient(to top, #0a0a0c 10%, rgba(10, 10, 12, 0.7) 50%, rgba(10, 10, 12, 0.2) 100%)",
        "card-gradient": "linear-gradient(to top, #0a0a0c 0%, rgba(10, 10, 12, 0.8) 40%, transparent 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
