/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html","./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#6B21A8",
        primaryLight: "#EDE9FE",
        ink: "#0F172A"
      },
      boxShadow: {
        phone: "0 24px 60px rgba(0,0,0,0.12)"
      }
    }
  },
  plugins: []
}