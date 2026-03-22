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
        cosmic: {
          dark: "#0a0a1a",
          purple: "#6b21a8",
          blue: "#1e3a8a",
          teal: "#0d9488",
        },
      },
    },
  },
  plugins: [],
};
export default config;
