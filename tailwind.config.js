/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(222 47.4% 11.2%)',
        text: 'hsl(210 40% 96.1%)',
        muted: 'hsl(210 40% 96.1% / 0.6)',
        accent: 'hsl(204 96% 60%)',
        primary: 'hsl(220 89.8% 57.8%)',
        surface: 'hsl(222 47.4% 15.1%)',
        'surface-light': 'hsl(222 47.4% 18%)',
        danger: 'hsl(0 84.2% 60.2%)',
        success: 'hsl(142.1 76.2% 36.3%)'
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
        'sm': '4px'
      },
      spacing: {
        'xl': '24px',
        'lg': '16px',
        'md': '8px',
        'sm': '4px'
      },
      boxShadow: {
        'card': '0 4px 8px hsla(0, 0%, 0%, 0.1)',
        'modal': '0 10px 20px hsla(0, 0%, 0%, 0.2)',
        'glow': '0 0 20px hsla(204, 96%, 60%, 0.3)'
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-gentle': 'bounce 2s infinite',
        'wave': 'wave 2s ease-in-out infinite'
      },
      keyframes: {
        wave: {
          '0%, 100%': { transform: 'scaleY(1)' },
          '50%': { transform: 'scaleY(1.5)' }
        }
      }
    },
  },
  plugins: [],
}