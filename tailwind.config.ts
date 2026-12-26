import type { Config } from 'tailwindcss'
import { fontFamily } from 'tailwindcss/defaultTheme'

// Colors are RGB channels in CSS variables (see globals.css) so they switch
// with the theme and still accept Tailwind opacity modifiers like `bg-brand/10`.
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`

const config: Config = {
  darkMode: 'class',
  content: ['./src/components/**/*.{js,ts,jsx,tsx,mdx}', './src/app/**/*.{js,ts,jsx,tsx,mdx}', './src/lib/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1.25rem', md: '2rem' },
      screens: { '2xl': '1200px' },
    },
    extend: {
      colors: {
        background: token('background'),
        foreground: token('foreground'),
        subtle: token('subtle'),
        card: token('card'),
        border: token('border'),
        muted: {
          DEFAULT: token('muted'),
          foreground: token('muted-foreground'),
        },
        brand: {
          /** Fills and decoration. Same hue in both themes. */
          DEFAULT: token('brand'),
          /** Brand-colored text; lighter in dark mode to keep WCAG AA. */
          ink: token('brand-ink'),
        },
        /** The text colour, thinned: hovers and underlines that work on paper and on plum alike. */
        tint: {
          DEFAULT: 'color-mix(in srgb, currentColor 12%, transparent)',
          strong: 'color-mix(in srgb, currentColor 40%, transparent)',
        },
        /** Flat plum ground of the hero and closing band; use the `poster` class, which sets the text too. */
        poster: {
          DEFAULT: token('poster'),
          disc: token('poster-disc'),
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', ...fontFamily.sans],
        mono: ['var(--font-mono)', ...fontFamily.mono],
      },
      boxShadow: {
        lift: '0 2px 4px 0 rgb(0 0 0 / 0.04), 0 24px 48px -16px rgb(0 0 0 / 0.24)',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}

export default config
