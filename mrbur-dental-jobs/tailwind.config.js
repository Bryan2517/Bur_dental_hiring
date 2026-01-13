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
          50: '#E8F1F8',
          100: '#D1E3F1',
          200: '#A3C7E3',
          300: '#75ABD5',
          400: '#478FC7',
          500: '#1E5BA8', // Main brand blue
          600: '#184986',
          700: '#123764',
          800: '#0C2542',
          900: '#061221',
        },
        secondary: {
          50: '#EBF4FC',
          100: '#D7E9F9',
          200: '#AFD3F3',
          300: '#87BDED',
          400: '#5FA7E7',
          500: '#2B6CB0', // Medium blue
          600: '#22568C',
          700: '#1A4169',
          800: '#112B46',
          900: '#091623',
        },
        neutral: {
          50: '#F7FAFC',
          100: '#EDF2F7',
          200: '#E2E8F0',
          300: '#CBD5E0',
          400: '#A0AEC0',
          500: '#718096',
          600: '#4A5568',
          700: '#2D3748',
          800: '#1A202C',
          900: '#171923',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 2px 15px rgba(30, 91, 168, 0.08)',
        'medium': '0 4px 25px rgba(30, 91, 168, 0.12)',
        'large': '0 10px 40px rgba(30, 91, 168, 0.15)',
      }
    },
  },
  plugins: [],
}