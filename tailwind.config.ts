import type { Config } from 'tailwindcss'
import plugin from 'tailwindcss/plugin'

// no Tacho: dark, warm restaurant palette with the gold of the logo.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    screens: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        ink: {
          950: '#0e0d0c',
          900: '#151413',
          850: '#1a1918',
          800: '#201f1d',
          700: '#2b2927',
          600: '#4a4744',
        },
        gold: {
          200: '#f3e2b3',
          300: '#ecd08a',
          400: '#e0b85a',
          500: '#c99a3b',
          600: '#a87c27',
        },
        ember: {
          400: '#ef4a3f',
          500: '#d62f2a',
          600: '#b3241f',
          700: '#8c1b17',
        },
        cream: {
          50: '#fbf8f1',
          100: '#f4eee1',
          200: '#e8dfcb',
        },
        basil: {
          500: '#3f7d3a',
          600: '#2f6229',
        },
        muted: '#5c5852',
        wood: {
          600: '#6a4424',
          700: '#5b3a1f',
          800: '#4a2f19',
          900: '#3a2414',
        },
        brick: {
          700: '#2e1a14',
          800: '#2a1712',
          900: '#1a1210',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', '"Cormorant"', 'Georgia', 'serif'],
        script: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Jost', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      fontSize: {
        hero: ['clamp(3rem, 8.5vw, 7rem)', { lineHeight: '0.98', letterSpacing: '-0.01em' }],
        section: ['clamp(2.3rem, 4.6vw, 3.75rem)', { lineHeight: '1.05', letterSpacing: '-0.005em' }],
      },
      spacing: {
        section: 'clamp(4.5rem, 9vw, 8rem)',
        gutter: '1rem',
        nav: '4.5rem',
      },
      maxWidth: {
        site: '80rem',
      },
      borderRadius: {
        card: '1.25rem',
        blob: '58% 42% 55% 45% / 45% 52% 48% 55%',
      },
      boxShadow: {
        card: '0 10px 30px -12px rgb(11 11 12 / 0.25)',
        'card-hover': '0 24px 48px -16px rgb(11 11 12 / 0.45)',
        glow: '0 0 80px 10px rgb(224 184 90 / 0.25)',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) rotate(0deg)' },
          '50%': { transform: 'translate3d(0, -14px, 0) rotate(6deg)' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
        kenburns: {
          from: { transform: 'scale(1.02)' },
          to: { transform: 'scale(1.14)' },
        },
        marquee: {
          to: { transform: 'translateX(-50%)' },
        },
        scrollcue: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(200%)' },
        },
        progress: {
          from: { transform: 'scaleX(0)' },
          to: { transform: 'scaleX(1)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'spin-slow': 'spin-slow 40s linear infinite',
        kenburns: 'kenburns 9s ease-out forwards',
        marquee: 'marquee 40s linear infinite',
        scrollcue: 'scrollcue 2s ease-in-out infinite',
        // Must match SLIDE_MS in Hero.tsx.
        'slide-progress': 'progress 7s linear forwards',
      },
    },
  },
  plugins: [
    plugin(({ addVariant }) => {
      addVariant('hover-hover', '@media (hover: hover)')
    }),
  ],
} satisfies Config
