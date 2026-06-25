/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#2E5BFF",
          hover: "#1A44D4",
        },
        secondary: {
          DEFAULT: "#6C63FF",
          hover: "#554CD8",
        },
        accent: {
          DEFAULT: "#00C2FF",
          hover: "#00A6DB",
        },
        bg: {
          light: "#F8FAFC",
          dark: "#0B0F19",
        },
        text: {
          light: {
            DEFAULT: "#111827",
            muted: "#4B5563",
          },
          dark: {
            DEFAULT: "#F1F5F9",
            muted: "#94A3B8",
          },
        },
        card: {
          light: "#FFFFFF",
          dark: "#151B2C",
        },
        border: {
          light: "#E2E8F0",
          dark: "#222C44",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};
