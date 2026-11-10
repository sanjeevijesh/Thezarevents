const path = require('path');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    path.join(__dirname, 'app/**/*.{js,ts,jsx,tsx,mdx}'),
    path.join(__dirname, 'components/**/*.{js,ts,jsx,tsx,mdx}'),
    path.join(__dirname, 'features/**/*.{js,ts,jsx,tsx,mdx}'),
    path.join(__dirname, '../../packages/**/*.{js,ts,jsx,tsx,mdx}'),
    // Root execution relative fallbacks
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './features/**/*.{js,ts,jsx,tsx,mdx}',
    './apps/web/app/**/*.{js,ts,jsx,tsx,mdx}',
    './apps/web/components/**/*.{js,ts,jsx,tsx,mdx}',
    './apps/web/features/**/*.{js,ts,jsx,tsx,mdx}',
    './packages/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        thezar: {
          navy: '#0D0204',
          charcoal: '#170508',
          crimson: '#4A040D',
          'crimson-dark': '#200206',
          'crimson-deep': '#2E0308',
          'crimson-light': '#7A0C1B',
          'crimson-glow': '#9B111E',
          gold: '#D4AF37',
          'gold-light': '#F9E498',
          'gold-bright': '#FFDF73',
          'gold-dark': '#996515',
          'gold-bronze': '#6B420A',
          black: '#070102',
          cream: '#FAF6F0',
          success: '#16A36A',
          warning: '#E5A33A',
          danger: '#D9534F',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        heading: ['Outfit', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        serif: ['Outfit', 'Plus Jakarta Sans', '-apple-system', 'sans-serif'],
        body: ['Plus Jakarta Sans', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Outfit', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'gold-glow': '0 0 35px -5px rgba(212, 175, 55, 0.45)',
        'gold-glow-lg': '0 0 60px -10px rgba(212, 175, 55, 0.65)',
        'crimson-glow': '0 0 45px -5px rgba(122, 12, 27, 0.55)',
        'card-elevated': '0 15px 45px -10px rgba(7, 1, 3, 0.6)',
      },
    },
  },
  plugins: [],
};
