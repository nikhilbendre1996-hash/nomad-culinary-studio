import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Rethink Sans"', "sans-serif"],
        serif: ['"DM Serif Display"', "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
