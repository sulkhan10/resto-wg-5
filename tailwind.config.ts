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
        brand: {
          orange: "#FF4900",
          black: "#231F20",
          offwhite: "#FCFAF8",
          dark: "#1A1512",
          terracotta: "#D65A31",
          teal: "#00838F",
          lavender: "#C5B4E3",
          lightblue: "#E1F5FE",
          maroon: "#7B1D3C",
          yellow: "#FDB813",
        },
      },
      fontFamily: {
        sans: ["var(--font-space)", "sans-serif"],
        passion: ["var(--font-passion)", "sans-serif"],
        serif: ["var(--font-playfair)", "serif"],
        alfa: ["var(--font-alfa)", "serif"],
        space: ["var(--font-space)", "sans-serif"],
        outfit: ["var(--font-outfit)", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;
