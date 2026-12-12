/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#F04450', dark: '#D9363F', soft: '#FFE8E9' },
        ink: '#222222',
        muted: '#858585',
        surface: '#F5F5F5',
        blush: '#FFF3F3',
        gold: '#F5A623',
        line: '#E6E6E6',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      maxWidth: { container: '72rem' },
      borderRadius: { hero: '6rem' },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(34,34,34,.18)',
        card: '0 2px 10px -4px rgba(34,34,34,.10)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: { 'fade-up': 'fade-up .5s ease-out both' },
    },
  },
  plugins: [],
};
