/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        frost: {
          bg: '#070A12',
          panel: '#0D1222',
          card: '#11182D',
          neon: '#38BDF8',
          purple: '#8B5CF6',
          soft: '#A5B4FC'
        }
      },
      boxShadow: {
        neon: '0 0 24px rgba(56,189,248,0.25)'
      }
    }
  },
  plugins: []
};
