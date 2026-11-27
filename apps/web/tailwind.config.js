const path = require('path');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    path.join(__dirname, 'app/**/*.{js,ts,jsx,tsx,mdx}'),
    path.join(__dirname, 'components/**/*.{js,ts,jsx,tsx,mdx}'),
    path.join(__dirname, 'features/**/*.{js,ts,jsx,tsx,mdx}'),
    path.join(__dirname, '../../packages/**/*.{js,ts,jsx,tsx,mdx}'),
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './features/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        thezar: {
          burgundy: '#65000B',
          'burgundy-deep': '#470007',
          'burgundy-soft': '#7D0C18',
          royal: '#B50918',
          'royal-hover': '#960613',
          gold: '#D4A33D',
          'gold-light': '#E7C576',
          'gold-dark': '#9E741E',
          ivory: '#F8F5EF',
          'ivory-warm': '#F2ECE1',
          charcoal: '#292929',
          'charcoal-muted': '#57534E',
          // Legacy token aliases for backward compatibility with historical routes
          navy: '#65000B',
          crimson: '#65000B',
          'crimson-dark': '#470007',
          'crimson-deep': '#470007',
          'crimson-light': '#B50918',
          'crimson-glow': '#B50918',
          'gold-bright': '#E7C576',
          'gold-bronze': '#9E741E',
          black: '#292929',
          cream: '#F8F5EF',
          success: '#15803D',
          warning: '#B45309',
          danger: '#B50918',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'var(--font-tamil)', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        heading: ['var(--font-playfair)', 'var(--font-tamil)', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        serif: ['var(--font-playfair)', 'var(--font-tamil)', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['var(--font-playfair)', 'var(--font-tamil)', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        tamil: ['var(--font-tamil)', 'var(--font-inter)', 'sans-serif'],
      },
      boxShadow: {
        'editorial': '0 10px 30px -10px rgba(101, 0, 11, 0.12)',
        'editorial-lg': '0 20px 50px -15px rgba(101, 0, 11, 0.18)',
        'gold-subtle': '0 4px 20px -4px rgba(212, 163, 61, 0.25)',
      },
    },
  },
  plugins: [],
};
