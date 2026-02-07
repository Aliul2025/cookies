/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "selector",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
        colors: {
            "primary": "#6366F1", // Vibrant Indigo accent color
            "background-light": "#f6f6f8",
            "background-dark": "#0B0F14",
            "form-card": "#111A22",
            "border-dark": "#1C2A38",
            "text-primary": "#F2F5F7",
            "text-secondary": "#9AA4AF",
            "surface": "#111A22",
            "border-color": "#1C2A38",
        },
        fontFamily: {
            "display": ["Inter", "sans-serif"]
        },
        borderRadius: {
            "DEFAULT": "0.5rem",
            "lg": "1rem",
            "xl": "1.5rem",
            "full": "9999px",
            "logo": "20px"
        },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries'),
  ],
}
