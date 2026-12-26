import { clsx } from 'clsx'

type MarkProps = {
  className?: string
  /** Line width in the 1888-unit drawing: thick for an icon, thin for a poster. */
  stroke?: number
  /** Class for the two discs; the lines take the text colour. */
  discClassName?: string
  /** Lines draw and discs grow once, with the first paint. */
  draw?: boolean
}

/**
 * The logo: two discs stacked into an 8, with an S running through them. Inline
 * rather than an image, so it takes its colours from where it stands. Always
 * decorative: the name is next to it.
 */
export function Mark({ className, stroke = 60, discClassName = 'fill-brand', draw = false }: MarkProps) {
  return (
    <svg viewBox="26 26 1836 1836" aria-hidden="true" className={clsx('overflow-visible', draw && 'mark-draw', className)}>
      <g className={discClassName}>
        <circle cx="944" cy="501" r="444" />
        <circle cx="944" cy="1388" r="444" />
      </g>
      <g fill="none" stroke="currentColor" strokeWidth={stroke}>
        <path pathLength={1} d="M1387 1388a444 444 0 1 0-443-443" />
        <path pathLength={1} d="M500 501a444 444 0 1 0 444 444" />
      </g>
    </svg>
  )
}
