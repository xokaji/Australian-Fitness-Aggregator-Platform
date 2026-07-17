/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // toggled via a class on <html> - powers the Dark Mode bonus feature
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Deep eucalyptus-teal: brand/primary, evokes coast + bushland rather than generic SaaS blue
        brand: {
          50: '#EAF4F3', 100: '#CCE5E3', 200: '#99CBC7', 300: '#66B1AA',
          400: '#33978E', 500: '#0F4C4A', 600: '#0C3D3B', 700: '#092E2D',
          800: '#061F1E', 900: '#030F0F',
        },
        // Sunset coral: energy accent for CTAs, timers, active states
        coral: {
          50: '#FFEEE9', 100: '#FFD3C4', 200: '#FFB199', 300: '#FF8F6E',
          400: '#FF6B4A', 500: '#FF5A3C', 600: '#E6432A', 700: '#B93420',
          800: '#8C2718', 900: '#5E1A10',
        },
        sand: { 50: '#FCFBF8', 100: '#F7F5F0', 200: '#EDE9E0' },
        ink: { 900: '#0B1613', 800: '#11201D', 700: '#1A2E29' },
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'sans-serif'], // bold, athletic, scoreboard-adjacent headings
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'], // timers, QR countdowns, timetables, data
      },
    },
  },
  plugins: [],
};
