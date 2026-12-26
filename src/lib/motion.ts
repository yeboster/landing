/**
 * Shared motion language: import from here so the whole site moves the same
 * way. Everything runs on CSS and the Web Animations API; there is no
 * animation library.
 */

export const ease = [0.16, 1, 0.3, 1] as const

/** The same curve for `style` and `element.animate()`. In classes, use `ease-out-expo`. */
export const easing = `cubic-bezier(${ease.join(', ')})`

/** Seconds. */
export const duration = {
  fast: 0.3,
  base: 0.6,
  slow: 0.9,
} as const

/** Where a scroll-in entrance starts from, as a CSS transform. It always fades in too. */
export type Entrance = string

export const fadeUp: Entrance = 'translateY(24px)'
export const fadeIn: Entrance = 'none'
export const scaleIn: Entrance = 'translateY(16px) scale(0.96)'
