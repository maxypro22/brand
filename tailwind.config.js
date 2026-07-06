/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#2b2b2b",
        soft: "#3a3a3a",
        muted: "#8a8a8a",
        faint: "#b8b8b8",
        gold: "#b8975a",
        goldsoft: "#c9ad74",
        teal: "#3fa9ba",
        link: "#3f6f7a",
        line: "#e2e2e2",
        linedark: "#2f2f2f",
        surface: "#f7f7f7",
        surface2: "#fbfbfb",
      },
      fontFamily: {
        heading: ['"Playfair Display"', "Georgia", "serif"],
        body: ["Jost", '"Helvetica Neue"', "Arial", "sans-serif"],
        ar: ["Amiri", "serif"],
      },
      maxWidth: {
        container: "1400px",
        wide: "1680px",
      },
      transitionTimingFunction: {
        "out-soft": "cubic-bezier(.22,.61,.36,1)",
        "inout-soft": "cubic-bezier(.65,.05,.36,1)",
      },
    },
  },
  plugins: [],
};
