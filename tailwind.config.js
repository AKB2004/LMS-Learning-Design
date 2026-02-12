
export default {content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        space: {
          black: '#050510',
          dark: '#0a0a1f',
        },
        holo: {
          pink: '#ec4899',
          blue: '#3b82f6',
          purple: '#8b5cf6',
          green: '#10b981',
        },
        chrome: {
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
        }
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
        'float': 'float-slow 6s ease-in-out infinite',
      }
    },
  },
}
