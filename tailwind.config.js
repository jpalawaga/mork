/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#000000",
        bone: "#f5f0e1",
        hazard: "#fff200",
        rot: "#ff2bd6",
        blood: "#e10600",
        ash: "#1a1a1a",
        grave: "#2a2a2a",
      },
      fontFamily: {
        display: ['"Rubik Mono One"', "system-ui", "sans-serif"],
        body: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        brutal: "6px 6px 0 0 #000000",
        "brutal-hazard": "6px 6px 0 0 #fff200",
      },
    },
  },
  plugins: [],
};
