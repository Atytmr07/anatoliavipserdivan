import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#0E0D0B',
        surface: '#1A1917',
        panel: '#211F1B',
        ivory: '#F3EEE3',
        muted: '#A79F8F',
        gold: {
          light: '#E8C86B',
          DEFAULT: '#C29539',
          deep: '#9A7628',
        },
      },
      fontFamily: {
        display: ['var(--font-cinzel)', 'Georgia', 'serif'],
        body: ['var(--font-jost)', 'system-ui', 'sans-serif'],
        flourish: ['var(--font-cormorant)', 'Georgia', 'serif'],
      },
      borderColor: {
        hairline: 'rgba(194, 149, 57, 0.25)',
      },
      boxShadow: {
        gold: '0 0 28px -6px rgba(194, 149, 57, 0.45)',
        'gold-lg': '0 0 48px -8px rgba(194, 149, 57, 0.55)',
        panel: '0 18px 40px -28px rgba(0, 0, 0, 0.9)',
      },
      letterSpacing: {
        luxe: '0.22em',
        wordmark: '0.3em',
      },
      maxWidth: {
        content: '1240px',
      },
      transitionTimingFunction: {
        luxe: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
      },
    },
  },
  plugins: [],
}

export default config
