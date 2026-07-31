import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          light: '#FEFEFB',
          DEFAULT: '#FDFAF6',
          dark: '#F5EFE6',
        },
        champagne: {
          light: '#FAF0E6',
          DEFAULT: '#F2E0C8',
          dark: '#E8CBA8',
        },
        gold: {
          light: '#DFC99A',
          DEFAULT: '#C9A66B',
          dark: '#A08040',
        },
        wine: {
          light: '#A83050',
          DEFAULT: '#7B1535',
          dark: '#5C0F26',
        },
        charcoal: {
          light: '#6B6B6B',
          DEFAULT: '#2D2D2D',
          dark: '#1A1A1A',
        },
        blush: {
          light: '#FDF4F2',
          DEFAULT: '#EDCDC5',
          dark: '#D4A090',
        },
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'Times New Roman', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'sans-serif'],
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
        bounceY: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(6px)' },
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'bounce-y': 'bounceY 1.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
