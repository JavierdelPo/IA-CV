/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        paper: {
          50: '#FAFAF8',
          100: '#F4F3EF',
          200: '#EAE7E0',
          300: '#DBD6CC',
        },
        charcoal: {
          950: '#0D0E10',
          900: '#141518',
          850: '#1A1C20',
          800: '#22242A',
          700: '#30333B',
        },
        wood: {
          100: '#F6EFE6',
          200: '#E8D5BD',
          300: '#D4B48C',
          400: '#B88B58',
          500: '#9A6B3E',
          600: '#7C522B',
          700: '#5D3C1E',
        },
      },
      boxShadow: {
        studio: '0 20px 50px -20px rgba(24, 24, 27, 0.12)',
        'wood-sm': '0 8px 24px -8px rgba(154, 107, 62, 0.35)',
      },
    },
  },
  plugins: [],
};
