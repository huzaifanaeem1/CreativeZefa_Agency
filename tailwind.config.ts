import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // CreativeZefa Dark Aesthetic Tokens
        background: {
          DEFAULT: "#111315",
          secondary: "#191C1F",
          tertiary: "#141719",
        },
        card: {
          DEFAULT: "#1D2124",
          hover: "#23282C",
        },
        accent: {
          DEFAULT: "#3C9E61", // CreativeZefa emerald green
          hover: "#348A54",
          muted: "rgba(60, 158, 97, 0.14)",
          glow: "rgba(60, 158, 97, 0.35)",
        },
        secondary: {
          text: "#A5A9AC",
          muted: "#767A7D",
        },
        border: {
          DEFAULT: "rgba(255, 255, 255, 0.09)",
          hover: "rgba(255, 255, 255, 0.18)",
          subtle: "rgba(255, 255, 255, 0.05)",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "-apple-system", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1.25rem",
          sm: "1.5rem",
          lg: "2rem",
          xl: "2.5rem",
          "2xl": "3rem",
        },
        screens: {
          sm: "640px",
          md: "768px",
          lg: "1024px",
          xl: "1280px",
          "2xl": "1440px",
        },
      },
      boxShadow: {
        "card-subtle": "0 4px 20px -2px rgba(0, 0, 0, 0.5)",
        "card-hover": "0 10px 30px -5px rgba(0, 0, 0, 0.7), 0 0 1px 1px rgba(255, 255, 255, 0.1)",
        "accent-glow": "0 0 25px -5px rgba(60, 158, 97, 0.45)",
      },
    },
  },
  plugins: [],
};

export default config;
