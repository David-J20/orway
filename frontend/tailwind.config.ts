import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        orway: {
          ink: "#0B0B0F",
          glow: "#F5F5F5",
          accent: "#FFB400",
        },
      },
    },
  },
  plugins: [],
};

export default config;
