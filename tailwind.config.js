/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#C4A484',
          light: '#D4B999',
          dark: '#A48A64',
        },
        secondary: {
          DEFAULT: '#A4907C',
          light: '#B4A08C',
          dark: '#94806C',
        },
        accent: {
          DEFAULT: '#8d7b68',
          light: '#9d8b78',
          dark: '#7d6b58',
        },
        background: {
          DEFAULT: '#FAF5EF',
          light: '#FFFBF5',
        },
        surface: {
          DEFAULT: '#F1DEC9',
          light: '#F5E5D4',
        },
        dark: {
          DEFAULT: '#1a1a1a',
          light: '#2a2a2a',
        },
      },
      fontFamily: {
        heading: ['var(--font-playfair)', 'Georgia', 'serif'],
        body: ['var(--font-inter)', 'Arial', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
