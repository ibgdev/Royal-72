/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        royal: {
          bg: '#43090D',
          dark: '#2A080B',
          deep: '#1E0406',
          surface: '#35080B',
          gold: '#D6AD55',
          'gold-light': '#F5D98E',
          'gold-dark': '#9E7727',
          ivory: '#FFF2D2',
          beige: '#D9C6A0',
        },
      },
      fontFamily: {
        display: ['"Cinzel"', '"Playfair Display"', 'Georgia', 'serif'],
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        royal: '0 14px 40px -12px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(214, 173, 85, 0.22)',
        gold: '0 0 28px -6px rgba(214, 173, 85, 0.45)',
        'gold-sm': '0 4px 18px -6px rgba(214, 173, 85, 0.35)',
      },
    },
  },
  plugins: [],
};
