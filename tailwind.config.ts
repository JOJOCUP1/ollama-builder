import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // B2B Premium Palette (from CLAUDE.md)
        background: '#FAFAF9',
        foreground: '#1A1916',
        subtle: '#F4F4F2',
        overlay: '#EEECEA',
        border: '#E4E2DF',
        'border-strong': '#C9C7C4',
        'text-primary': '#1A1916',
        'text-secondary': '#706E69',
        'text-tertiary': '#A09D98',
        accent: '#1D1D1B',
        'accent-hover': '#2D2D2B',
        'accent-text': '#FAFAF9',
        brand: '#5B6AF0',
        success: '#1A7F5A',
        warning: '#B45309',
        danger: '#C0392B',
        // Dark mode
        'dark-bg': '#111110',
        'dark-bg-subtle': '#1A1A18',
        'dark-border': '#2A2A28',
        'dark-text-primary': '#EDEDEB',
        'dark-text-secondary': '#878580',
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        sans: ['var(--font-sans)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      spacing: {
        '2': '8px',
        '4': '16px',
        '6': '24px',
        '8': '32px',
        '12': '48px',
        '16': '64px',
        '20': '80px',
        '24': '96px',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.97)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
