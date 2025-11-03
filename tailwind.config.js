/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#2563eb",
        secondary: "#1e293b",
        accent: "#f59e0b",
        danger: "#ef4444",
      },
      fontFamily: {
        english: ["Inter", "sans-serif"],
        persian: ["IRANYekanXFaNum", "sans-serif"],
      },
    },
  },
  plugins: [],
};
