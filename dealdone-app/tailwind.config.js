/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
        colors: {
            "primary": "#2463eb",
            "background-light": "#f6f6f8",
            "background-dark": "#111621",
            "card-dark": "#121214",
            "gold": "#C9A24D",
            "secondary-text": "#8E8E93",
            "gold-accent": "#FFD700",
            "gold-dim": "#C5A000",
            "luxury-blue": "#2563eb",
            "action-blue": "#2563EB",
            "accent-gold": "#D4AF37",
            "accent-gold-dim": "#8A7E55",
        },
        fontFamily: {
            "display": ["Inter", "sans-serif"],
            "body": ["Noto Sans", "sans-serif"],
        },
        borderRadius: {
            "DEFAULT": "0.5rem",
            "lg": "1rem",
            "xl": "1.5rem",
            "2xl": "1.5rem",
            "card": "22px",
            "full": "9999px",
            "custom": "22px"
        },
        boxShadow: {
          "gold-glow": "0 0 20px rgba(255, 215, 0, 0.4)",
          'glow': '0 0 20px -5px rgba(13, 108, 242, 0.3)',
          'glow-gold': '0 0 15px -5px rgba(212, 175, 55, 0.3)',
          'glow-intense': '0 0 25px -5px rgba(242, 185, 13, 0.5)',
        },
        backgroundImage: {
          'gold-gradient': 'linear-gradient(135deg, #FFD700 0%, #FDB931 100%)',
          'luxury-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 100%)',
          'card-gradient': 'linear-gradient(180deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0) 100%)',
          'glow-gradient': 'radial-gradient(circle at center, rgba(19, 91, 236, 0.15) 0%, rgba(16, 22, 34, 0) 70%)',
          'dark-gradient': 'linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.8) 100%)',
        }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries'),
  ],
}
