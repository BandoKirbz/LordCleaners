import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary-blue": "#3E63DD",
        "primary-blue-hover": "#2E4FC7",
        "secondary-light-blue": "#F2F5FF",
        "accent-gold": "#F4C430",
        "accent-cyan": "#00D9FF",
        "neutral-dark": "#1E1E1E",
        "neutral-gray": "#6B6B6B",
        "neutral-light": "#EDEDED",
      },
    },
  },
  plugins: [],
};

export default config;

