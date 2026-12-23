/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        lab: {
          bg: "#0a0e17",
          surface: "#111827",
          card: "#1a2234",
          border: "#2a3548",
          neon: "#00e5ff",
          neon2: "#7c4dff",
          acid: "#a3e635",
          base: "#fb7185",
          danger: "#ff4757",
          warning: "#ffa502",
          safe: "#2ed573",
        },
      },
      fontFamily: {
        sans: ["Cairo", "Segoe UI", "system-ui", "sans-serif"],
      },
      animation: {
        bubble: "bubble 2s ease-in-out infinite",
        "shake": "shake 0.5s ease-in-out",
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
        "float-up": "float-up 3s ease-out forwards",
      },
      keyframes: {
        bubble: {
          "0%, 100%": { transform: "translateY(0) scale(1)", opacity: "0.7" },
          "50%": { transform: "translateY(-20px) scale(1.2)", opacity: "0.3" },
        },
        shake: {
          "0%, 100%": { transform: "translateX(0)" },
          "20%": { transform: "translateX(-10px)" },
          "40%": { transform: "translateX(10px)" },
          "60%": { transform: "translateX(-8px)" },
          "80%": { transform: "translateX(8px)" },
        },
        "glow-pulse": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(0,229,255,0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(0,229,255,0.6)" },
        },
        "float-up": {
          "0%": { transform: "translateY(0)", opacity: "1" },
          "100%": { transform: "translateY(-100px)", opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};
