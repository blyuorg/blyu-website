/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#F8F7F5",
        surface: "#FFFFFF",
        primary: "#FF2D78",
        secondary: "#A855F7",
        tertiary: "#2B7FFF",
        body: "#0A0A0B",
        muted: "#5A5A6A",
        border: "rgba(0,0,0,0.07)",
      },
      fontFamily: {
        sans: ['"DM Sans"', 'sans-serif'],
        display: ['"Syne"', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #FF2D78, #A855F7, #2B7FFF)',
      }
    },
  },
  plugins: [],
}
