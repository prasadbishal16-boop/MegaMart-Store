import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        flipkart: {
          blue: "#2874F0",
          "blue-hover": "#1a5ec4",
          "blue-light": "#E8F0FE",
          yellow: "#FFE500",
          "yellow-hover": "#FFD600",
          dark: "#172337",
          "dark-light": "#212B36",
          gray: "#F1F3F6",
          text: "#212121",
          "text-light": "#878787",
          border: "#E0E0E0",
          success: "#388E3C",
          error: "#E53935",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        "flipkart": "0 2px 4px 0 rgba(0,0,0,.08), 0 1px 2px 0 rgba(0,0,0,.06)",
        "flipkart-hover": "0 4px 8px 0 rgba(0,0,0,.12), 0 2px 4px 0 rgba(0,0,0,.08)",
      },
    },
  },
  plugins: [],
};
export default config;