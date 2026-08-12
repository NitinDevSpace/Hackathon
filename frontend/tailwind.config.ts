import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#07111f",
        panel: "#0c1728",
        panelSoft: "#111e32",
        line: "#22324a",
        cyan: "#18d5ff",
        emerald: "#32d583",
        amber: "#fdb022",
        danger: "#f97066",
      },
      boxShadow: {
        glow: "0 0 40px rgba(24, 213, 255, 0.18)",
        panel: "0 18px 70px rgba(0, 0, 0, 0.32)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
