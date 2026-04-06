import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "SF Pro Display",
          "SF Pro Text",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },
      colors: {
        ink: "#171717",
        mist: "#f7f4ee",
        sand: "#efe7dc",
        stone: "#cbc4b7",
        cloud: "#fbfaf7",
      },
      boxShadow: {
        soft: "0 18px 60px rgba(34, 31, 25, 0.08)",
        float: "0 12px 32px rgba(50, 44, 36, 0.10)",
      },
      backgroundImage: {
        "mesh-light":
          "radial-gradient(circle at top, rgba(232,225,213,0.7), transparent 34%), radial-gradient(circle at 80% 20%, rgba(240,235,229,0.75), transparent 30%), linear-gradient(180deg, #fdfcf9 0%, #f6f1e8 100%)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};

export default config;
