import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#2563EB",
          dark: "#1D4ED8",
          light: "#60A5FA",
          soft: "#EFF6FF",
          foreground: "#FFFFFF",
        },
        secondary: "#3B82F6",
        accent: {
          DEFAULT: "#059669",
          dark: "#047857",
          soft: "#ECFDF5",
        },
        ink: {
          DEFAULT: "#0F172A",
          soft: "#64748B",
          faint: "#94A3B8",
        },
        app: {
          DEFAULT: "#F8FAFC",
          dark: "#0B1220",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          muted: "#F1F5F9",
          light: "#FFFFFF",
          dark: "#0F172A",
          darkmuted: "#0B1220",
        },
        line: {
          DEFAULT: "#E2E8F0",
          strong: "#CBD5E1",
          dark: "#1E293B",
        },
        success: "#059669",
        warning: "#D97706",
        danger: "#DC2626",
        destructive: "#DC2626",
      },
      fontFamily: {
        heading: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        data: ["var(--font-data)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        "4xl": "2rem",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(15,23,42,0.05)",
        card: "0 1px 2px rgba(15,23,42,0.06), 0 4px 12px -4px rgba(15,23,42,0.08)",
        lift: "0 12px 32px -12px rgba(15,23,42,0.18)",
      },
      keyframes: {
        floaty: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "floaty-slow": {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-16px)" },
        },
        "pulse-soft": {
          "0%,100%": { opacity: "0.55", transform: "scale(1)" },
          "50%": { opacity: "0.85", transform: "scale(1.05)" },
        },
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
        "floaty-slow": "floaty-slow 9s ease-in-out infinite",
        "pulse-soft": "pulse-soft 7s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
