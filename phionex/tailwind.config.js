/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B0A09",
          soft: "#141210",
          line: "#241F1B",
        },
        paper: {
          DEFAULT: "#FDFBF8",
          soft: "#F5F1EA",
          line: "#E8E1D6",
        },
        ember: {
          DEFAULT: "#FF5A1F",
          light: "#FF7A45",
          dark: "#D6430F",
        },
        blaze: {
          DEFAULT: "#E63946",
          dark: "#B5222D",
        },
        amber: {
          DEFAULT: "#FFB020",
        },
        ash: {
          DEFAULT: "#8A8580",
          light: "#B8B2AA",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        "flame-gradient": "linear-gradient(135deg, #FF5A1F 0%, #E63946 55%, #B5222D 100%)",
        "flame-radial": "radial-gradient(circle at 30% 20%, rgba(255,90,31,0.35), transparent 55%)",
      },
      boxShadow: {
        glow: "0 0 60px -12px rgba(255,90,31,0.45)",
        card: "0 8px 30px -8px rgba(0,0,0,0.25)",
      },
      keyframes: {
        "ember-drift": {
          "0%, 100%": { transform: "translate(0,0) scale(1)" },
          "50%": { transform: "translate(-3%, 4%) scale(1.08)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        "ember-drift": "ember-drift 12s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
}

