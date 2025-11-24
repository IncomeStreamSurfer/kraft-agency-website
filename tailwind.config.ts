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
        kraft: {
          cream: '#F8F5F1',
          brown: '#2A2320',
          accent: '#C27A5E',
          tan: '#D6BBA5',
          darkTan: '#A67F68',
        }
      },
    },
  },
  plugins: [],
};

export default config;
