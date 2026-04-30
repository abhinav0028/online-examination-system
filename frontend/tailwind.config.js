/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#FFFFFF',
        primary: '#0A0A0A',
        accent: 'rgba(0, 132, 255, 0.8)',
        glowPrimary: '#60B1FF',
        glowSecondary: '#319AFF',
        textPrimary: '#0A0A0A',
        textSecondary: '#4A4A4A',
        starOrange: '#FF801E',
        glassBg: 'rgba(255, 255, 255, 0.3)',
        glassBorder: 'rgba(0, 0, 0, 0.1)',
        glassHighlight: 'rgba(255, 255, 255, 0.25)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        fustat: ['Fustat', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 600ms ease-out forwards',
        'slide-in-top': 'slideInTop 500ms ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInTop: {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}
