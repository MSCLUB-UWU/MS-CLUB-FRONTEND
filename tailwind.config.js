/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ms: {
          blue: '#0078D4',
          'blue-hover': '#106EBE',
          'blue-dark': '#005A9E',
          'blue-light': '#EFF6FC',
          red: '#F25022',
          green: '#7FBA00',
          yellow: '#FFB900',
          cyan: '#00A4EF',
          'electric-cyan': '#50E6FF',
          navy: '#061324',
          'navy-dark': '#040C18',
          'navy-surface': '#0B172B',
          'navy-card': '#0E1E38',
          'navy-border': '#1A2E50',
        },
      },
      fontFamily: {
        sans: [
          'Segoe UI',
          'Segoe UI Variable',
          '-apple-system',
          'BlinkMacSystemFont',
          'Inter',
          'system-ui',
          'sans-serif',
        ],
      },
      boxShadow: {
        subtle: '0 1px 3px rgba(0, 0, 0, 0.05), 0 1px 2px rgba(0, 0, 0, 0.03)',
        card: '0 4px 20px -2px rgba(0, 0, 0, 0.05), 0 2px 6px -1px rgba(0, 0, 0, 0.03)',
        'card-hover': '0 10px 25px -3px rgba(0, 120, 212, 0.12), 0 4px 10px -2px rgba(0, 120, 212, 0.06)',
        'glow-blue': '0 0 25px -3px rgba(0, 120, 212, 0.35)',
        'glow-cyan': '0 0 25px -3px rgba(80, 230, 255, 0.35)',
      },
    },
  },
  plugins: [],
};
