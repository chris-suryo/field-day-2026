import type { Config } from 'tailwindcss';

/**
 * Design 3b tokens. The four team colors ARE the palette; grounded on a warm
 * off-black with cream text. Restyle centralized here + leaf components.
 */
export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        team: {
          red: '#D65A45',
          green: '#79B15A',
          blue: '#4C93C8',
          yellow: '#E0A93C',
        },
        field: {
          ink: '#16130F', // app / screen background
          deep: '#0E0D0B', // deepest ground
          footer: '#100E0B', // bottom nav
          panel: '#1E1A15', // cards
          line: '#2C271F', // hairlines
        },
        cream: '#F4EFE4',
      },
      fontFamily: {
        name: ['var(--font-bebas)', 'var(--font-inter)', 'system-ui', 'sans-serif'],
        num: ['var(--font-anton)', 'var(--font-inter)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        // keep `display` alias pointing at the name face for any earlier usage
        display: ['var(--font-bebas)', 'var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
