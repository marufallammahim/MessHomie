import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0D0B16",
        surface: "#171324",
        elevated: "#241B3C",
        violet: "#9B7BFF",
        lavender: "#C3AEFF",
        mint: "#21C78A",
        amber: "#FFB84D",
        coral: "#FF647C"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "var(--font-hind)", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
