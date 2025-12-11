/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        ethiopian: ['"Nunito"', "sans-serif"],
      },
      colors: {
        brand: {
          primary: "#00A651", // Flag Green
          "primary-hover": "#008C44",
          accent: "#FCDD09", // Flag Yellow
          "accent-hover": "#E5C908",
          red: "#DA121A", // Flag Red
          dark: "#111827",
          light: "#F3F4F6", // gray-100
        },
        ui: {
          card: "#FFFFFF",
          "card-dark": "#1F2937",
          border: "#E5E7EB",
          "border-dark": "#374151",
        },
      },
    },
  },
  plugins: [],
};
