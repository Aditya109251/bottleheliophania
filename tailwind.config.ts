import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "custom-red": "#e10600",
        "custom-black": "#050509",
        "custom-white": "#f5f5f5",
        "custom-gray": "#80838a",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        grotesk: ["var(--font-space-grotesk)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
