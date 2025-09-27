/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'hsl(220, 100%, 50%)',
          50: 'hsl(220, 100%, 95%)',
          100: 'hsl(220, 100%, 90%)',
          500: 'hsl(220, 100%, 50%)',
          600: 'hsl(220, 100%, 45%)',
          700: 'hsl(220, 100%, 40%)',
        },
        accent: {
          DEFAULT: 'hsl(30, 90%, 55%)',
          500: 'hsl(30, 90%, 55%)',
          600: 'hsl(30, 90%, 50%)',
        },
        bg: 'hsl(210, 15%, 95%)',
        surface: 'hsl(0, 0%, 100%)',
        'text-primary': 'hsl(210, 15%, 20%)',
        'text-secondary': 'hsl(210, 15%, 40%)',
        dark: {
          bg: 'hsl(220, 30%, 8%)',
          surface: 'hsl(220, 25%, 12%)',
          border: 'hsl(220, 20%, 18%)',
          text: 'hsl(220, 15%, 90%)',
          'text-secondary': 'hsl(220, 15%, 65%)',
        },
        cyan: {
          400: 'hsl(180, 100%, 60%)',
          500: 'hsl(180, 100%, 50%)',
          600: 'hsl(180, 100%, 40%)',
        }
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 15%, 20%, 0.08)',
        'modal': '0 12px 32px hsla(210, 15%, 20%, 0.16)',
        'glow': '0 0 20px rgba(0, 255, 255, 0.3)',
        'glow-lg': '0 0 40px rgba(0, 255, 255, 0.4)',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite alternate',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        'pulse-glow': {
          'from': { boxShadow: '0 0 20px rgba(0, 255, 255, 0.3)' },
          'to': { boxShadow: '0 0 40px rgba(0, 255, 255, 0.6)' }
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        }
      }
    },
  },
  plugins: [],
}