/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#050505',
          900: '#0d0d0d',
          800: '#151515',
          700: '#1f1f1f',
          600: '#2b2b2b',
          500: '#4a4a4a',
          400: '#7d7d7d',
          300: '#a8a8a8',
          200: '#d4d4d4',
          100: '#f2f1ee',
        },
        gold: {
          50: '#fbf7ea',
          100: '#f6edcf',
          200: '#efdfa6',
          300: '#e4c976',
          400: '#d4af37',
          500: '#b8912a',
          600: '#94721f',
          700: '#6f5418',
          800: '#4d3a11',
          900: '#2e230b',
        },
        champagne: {
          100: '#f3ece2',
          300: '#dcccb4',
          500: '#a8917a',
          700: '#6e5d4c',
        },
        bronze: {
          300: '#d9a27a',
          500: '#a86f45',
          700: '#6e4329',
        },
        success: {
          300: '#8ee0b0',
          500: '#2fa66a',
          700: '#17603c',
        },
        warning: {
          300: '#f5d07a',
          500: '#d99a22',
          700: '#7a5410',
        },
        error: {
          300: '#f5a3a3',
          500: '#d24b4b',
          700: '#7d2323',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['Manrope', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gold-metal':
          'linear-gradient(120deg, #f6e7b4 0%, #d4af37 22%, #8c6b22 46%, #f1d77e 68%, #c39a34 86%, #f6e7b4 100%)',
      },
      boxShadow: {
        gold: '0 10px 30px -10px rgba(212, 175, 55, 0.45)',
      },
    },
  },
  plugins: [],
};
