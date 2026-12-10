import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      colors: {
        dark: {
          bg: "#0B0F19",
          surface: "#111827",
          border: "#1F2937",
        },
        light: {
          bg: "#F8FAFC",
          surface: "#FFFFFF",
          border: "#E2E8F0",
        },
        accent: {
          indigo: "#6366F1",
          cyan: "#06B6D4",
          emerald: "#10B981",
        },
      },
    },
  },
  plugins: [],
};

export default config;
