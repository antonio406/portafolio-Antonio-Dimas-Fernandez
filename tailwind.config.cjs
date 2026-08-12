/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#4cd137",
          hover: "#44bd32",
        },
        grass: {
          50: "#f0fdf4",
          100: "#dcfce7",
          200: "#a3f7bf",
          300: "#69ed97",
          400: "#4cd137",
          DEFAULT: "#52c41a",
          600: "#44bd32",
          700: "#388e3c",
          800: "#2d7030",
          900: "#1e4d21",
        },
        sky: {
          50: "#f0f9ff",
          100: "#e0f2fe",
          200: "#bae6fd",
          300: "#70a1ff",
          400: "#38bdf8",
          DEFAULT: "#0ea5e9",
          600: "#0284c7",
          700: "#0369a1",
        },
        metallic: {
          darkBg: "#081510",
          darkCard: "#0e231a",
          lightCard: "#f1fbf5",
          borderDark: "#1e4f35",
          borderLight: "#a3e6c0",
          shine: "#73f0a5",
          skyShine: "#70d6ff",
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'metallic-gradient': 'linear-gradient(135deg, #091a13 0%, #0d281e 50%, #081510 100%)',
        'metallic-card': 'linear-gradient(145deg, rgba(22,66,34,0.85) 0%, rgba(10,35,22,0.95) 100%)',
        'metallic-light-card': 'linear-gradient(145deg, #ffffff 0%, #f0fdf4 100%)',
        'metallic-button-grass': 'linear-gradient(135deg, #52c41a 0%, #4cd137 50%, #22c55e 100%)',
        'metallic-button-sky': 'linear-gradient(135deg, #0ea5e9 0%, #38bdf8 50%, #0284c7 100%)',
      },
    },
  },
  plugins: [],
}