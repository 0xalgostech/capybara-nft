/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      filter: {
        'blur-3xl': 'blur(48px)',
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        '.bg-blend-screen': {
          'mix-blend-mode': 'screen',
        },
        '.bg-blend-soft-light': {
          'mix-blend-mode': 'soft-light',
        },
        '.will-change-transform-opacity': {
          'will-change': 'transform, opacity',
        },
        '.will-change-transform': {
          'will-change': 'transform',
        },
      });
    },
  ],

};
