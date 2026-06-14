import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Space Grotesk", "ui-sans-serif", "system-ui"],
      },
      colors: {
        base: "#000000",
        surface: "#0A0A0F",
        border: "#1A1A24",
        text: "#FFFFFF",
        muted: "#8888AA",
        accentBlue: "#6882B8",
        accentGreen: "#5E9B7A",
        accentAmber: "#B8A06A",
        accentRed: "#B86868",
        accentPurple: "#9878B8",
      },
      boxShadow: {
        soft: "0 8px 24px rgba(0, 0, 0, 0.6)",
      },
    },
  },
  plugins: [],
} satisfies Config;
