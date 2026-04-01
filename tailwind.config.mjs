/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        "surface":                  "#13131b",
        "surface-container-lowest": "#0d0d15",
        "surface-container-low":    "#1b1b23",
        "surface-container":        "#1f1f27",
        "surface-container-high":   "#292932",
        "surface-container-highest":"#34343d",
        "surface-variant":          "#34343d",
        "on-surface":               "#e4e1ed",
        "on-surface-variant":       "#9a8fa8",
        "primary":                  "#ffb77f",
        "primary-container":        "#ff8a00",
        "on-primary":               "#4e2600",
        "tertiary":                 "#00daf3",
        "secondary":                "#ffe48e",
        "on-secondary":             "#3b2f00",
        "outline-variant":          "#564334",
      },
      fontFamily: {
        headline: ["Epilogue", "sans-serif"],
        body:     ["Be Vietnam Pro", "sans-serif"],
        label:    ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
}