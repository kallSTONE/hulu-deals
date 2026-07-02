import type { Config } from "tailwindcss";

const config: Config = {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#6C47FF",
          hover: "#4E2FFF",
          soft: "#EEE8FF",
        },
        surface: "#FFFFFF",
        "surface-alt": "#F7F8FC",
        border: "#E5E7EB",
        text: {
          primary: "#111827",
          secondary: "#6B7280",
        },
        success: "#22C55E",
      },
      borderRadius: {
        "2xl": "16px",
        "3xl": "24px",
        "4xl": "28px",
      },
      boxShadow: {
        soft: "0 12px 30px rgba(17, 24, 39, 0.06)",
        elevated: "0 20px 50px rgba(17, 24, 39, 0.08)",
      },
      maxWidth: {
        content: "1440px",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
        30: "7.5rem",
      },
    },
  },
};

export default config;
