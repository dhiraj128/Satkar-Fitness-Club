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
        bgDark: "#070707",
        secondaryDark: "#111111",
        cardDark: "#181818",
        accentLime: "#E8FF3D",
        whiteClean: "#F5F5F5",
        textMuted: "#999999",
        borderDark: "#262626",
      },
      fontFamily: {
        heading: ["Space Grotesk", "Manrope", "sans-serif"],
        body: ["Inter", "Manrope", "sans-serif"],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
};
export default config;
