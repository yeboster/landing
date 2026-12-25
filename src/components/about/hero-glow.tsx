import { Aurora } from '@/components/aurora'

/**
 * Soft brand glow behind a page hero, shared by /about and /now. The
 * standard glow plus a faint dotted grid.
 */
export function HeroGlow() {
  return (
    <>
      <Aurora maxOffset={12} />
      <div aria-hidden className="bg-grid mask-radial pointer-events-none absolute inset-0 opacity-60" />
    </>
  )
}
