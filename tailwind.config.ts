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
        blanc: "#FFFFFF",
        neige: "#F9F9F7",
        pierre: "#F0EDE8",
        "pierre-dark": "#E2DDD6",
        ardoise: "#2C2E2B",
        "ardoise-mid": "#3D403C",
        "ardoise-soft": "#555855",
        muted: "#8A8D89",
        vert: "#2D5A35",
        "vert-alpin": "#3A7245",
        "vert-clair": "#4E9660",
        "vert-pale": "#E6F0E8",
        "vert-accent": "#6AB87A",
        mousse: "#8FAF74",
        "mousse-pale": "#EFF4E8",
        or: "#B89A4A",
      },
      fontFamily: {
        display: ["var(--font-jakarta)", "sans-serif"],
        serif: ["var(--font-instrument)", "serif"],
        lato: ["var(--font-lato)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
