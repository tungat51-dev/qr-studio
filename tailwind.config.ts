import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          pink: "#ff4ecb",
          purple: "#9b5cff",
          blue: "#3ec1ff",
          teal: "#00e5c4",
          yellow: "#ffd84d",
          orange: "#ff8a3c",
        },
      },
      boxShadow: {
        glow: "0 20px 60px -10px rgba(155, 92, 255, 0.45)",
        card: "0 10px 40px -8px rgba(15, 23, 42, 0.18)",
      },
      backgroundImage: {
        "rainbow-mesh":
          "radial-gradient(at 20% 20%, #ff4ecb 0px, transparent 50%), radial-gradient(at 80% 10%, #ffd84d 0px, transparent 50%), radial-gradient(at 80% 80%, #3ec1ff 0px, transparent 50%), radial-gradient(at 20% 80%, #00e5c4 0px, transparent 50%)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
