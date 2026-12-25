import { TechMarquee } from '@/components/tech-marquee'

/** The stack, as a slim strip between the work and what happens outside it. */
export function TechBand() {
  return (
    <section aria-label="Technologies I work with" className="w-full border-y border-border bg-subtle">
      <TechMarquee className="container py-3" />
    </section>
  )
}
