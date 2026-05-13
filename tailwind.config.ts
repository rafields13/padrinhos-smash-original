import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          primary: 'var(--brand-primary)',
          'primary-strong': 'var(--brand-primary-strong)',
          'primary-deep': 'var(--brand-primary-deep)',
          black: 'var(--brand-black)',
          white: 'var(--brand-white)',
          soft: 'var(--brand-soft)',
          'pink-soft': 'var(--brand-pink-soft)',
          border: 'var(--brand-border)',
          muted: 'var(--brand-muted)',
          cheddar: 'var(--brand-cheddar)',
          success: 'var(--brand-success)',
        },
      },
      borderRadius: { '4xl': '2rem', '5xl': '2.5rem' },
      boxShadow: {
        card: '0 1px 0 rgba(14,14,16,0.04), 0 12px 32px -16px rgba(184,15,69,0.18)',
        pop: '0 6px 0 0 var(--brand-primary-deep)',
      },
      screens: { xs: '420px' },
    },
  },
  plugins: [],
} satisfies Config;
