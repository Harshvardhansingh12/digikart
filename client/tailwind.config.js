/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f4ff',
          100: '#e0e9ff',
          200: '#c7d7fe',
          300: '#a5bbfc',
          400: '#8196f6',
          500: '#667eea',
          600: '#5563d1',
          700: '#4651b8',
          800: '#3b4394',
          900: '#333b76',
        },
        accent: {
          50: '#fef1f7',
          100: '#fee5f2',
          200: '#ffcbe6',
          300: '#ffa0d1',
          400: '#fe64af',
          500: '#f72585',
          600: '#e71676',
          700: '#c90b5f',
          800: '#a60d50',
          900: '#8a0f46',
        },
        gaming: {
          cyan: '#00d4ff',
          purple: '#6e44ff',
          dark: '#1a1a2e',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Rajdhani', 'sans-serif'],
        gaming: ['Oxanium', 'sans-serif'],
      },
      boxShadow: {
        'glow': '0 0 20px rgba(102, 126, 234, 0.5)',
        'glow-accent': '0 0 20px rgba(247, 37, 133, 0.5)',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
