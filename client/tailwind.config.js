/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Manrope", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        display: ["'Space Grotesk'", "Manrope", "sans-serif"],
        cursive: ["'Space Grotesk'", "Manrope", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
      },
      colors: {
        // Charcoal, slate, cyan and blue command-center palette
        abyssal: {
          dark: "#0B1017",
          card: "#141C27",
          surface: "#1C2735",
          border: "#2B3A4D",
          borderLight: "#41556E",
          jade: "#43C7E8",       // Legacy name; cyan primary interaction accent
          jadeHover: "#25B3D8",
          citron: "#7397F5",     // Legacy name; blue secondary accent
          citronHover: "#5C83E8",
          ivory: "#F2F6FC",
          secondary: "#B2C0D0",
          muted: "#8494A8",
          error: "#FB7185",
        },
        // Compatibility aliases for existing components
        brand: {
          dark: "#0B1017",
          darkSurface: "#141C27",
          darkBorder: "#2B3A4D",
          light: "#101720",
          card: "#1C2735",
          border: "#2B3A4D",
          lavender: "#43C7E8",
          lavenderHover: "#25B3D8",
          blue: "#7397F5",
          textDark: "#F2F6FC",
          textMuted: "#8494A8",
          textLight: "#F2F6FC",
          textLightMuted: "#B2C0D0",
        },
      },
      boxShadow: {
        "jade-glow": "0 0 22px -5px rgba(67, 199, 232, 0.2)",
        "jade-glow-lg": "0 0 44px -12px rgba(67, 199, 232, 0.24)",
        "citron-glow": "0 0 22px -5px rgba(115, 151, 245, 0.2)",
        "card-jade": "0 8px 26px -18px rgba(0, 0, 0, 0.85), 0 0 1px 1px rgba(43, 58, 77, 0.7)",
        "glass-inner": "inset 0 1px 1px 0 rgba(67, 199, 232, 0.1)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        }
      }
    },
  },
  plugins: [],
}
