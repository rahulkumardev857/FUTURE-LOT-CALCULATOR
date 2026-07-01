/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fffdf5',
          100: '#fff9e6',
          200: '#ffe082', // Accent Start
          300: '#ffd54f',
          400: '#ffca28',
          500: '#ffc107', // Accent Middle
          600: '#ffb300', // Accent Middle-2
          700: '#ffa000',
          800: '#ff8f00',
          900: '#f57c00', // Accent End
          gold: '#FFC107',
          dark: '#FFB300',
          light: '#FFE082',
          orange: '#F57C00',
        },
        dark: {
          pure: '#050505',  // Background
          card: '#0E0E0E',  // Card
          elevated: '#141414', // Elevated Card
          hover: '#1A1A1A', // Hover State
          border: 'rgba(255, 215, 0, 0.12)', // Subtle Gold Border
          subtle: '#1F1F1F',
          glow: 'rgba(255, 193, 7, 0.08)',
        },
        success: '#22C55E',
        loss: '#EF4444',
        info: '#3B82F6',
        warning: '#F59E0B',
      },
      fontFamily: {
        sans: ['Poppins', 'Outfit', 'Inter', 'SF Pro Display', 'sans-serif'],
        display: ['Space Grotesk', 'Poppins', 'Outfit', 'SF Pro Display', 'sans-serif'],
        mono: ['Space Mono', 'JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'gold-glow': '0 0 25px rgba(255, 193, 7, 0.08)',
        'gold-glow-lg': '0 0 45px rgba(255, 193, 7, 0.18)',
        'gold-glow-xl': '0 0 65px rgba(255, 193, 7, 0.3)',
        'premium-card': '0 12px 40px -10px rgba(0, 0, 0, 0.8), inset 0 1px 1px rgba(255, 255, 255, 0.02)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #FFE082 0%, #FFC107 40%, #FFB300 70%, #F57C00 100%)',
        'gold-gradient-soft': 'linear-gradient(135deg, rgba(255, 224, 130, 0.1) 0%, rgba(255, 193, 7, 0.03) 50%, rgba(245, 124, 0, 0.1) 100%)',
        'gold-text-gradient': 'linear-gradient(to right, #FFE082, #FFC107, #FFB300, #F57C00)',
        'dark-gradient': 'linear-gradient(to bottom, #0E0E0E, #050505)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 3s infinite linear',
        'float-slow': 'float 8s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) scale(1)' },
          '50%': { transform: 'translateY(-15px) scale(1.02)' },
        }
      }
    },
  },
  plugins: [],
}
