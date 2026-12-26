import { RevealGroup, RevealItem } from '@/components/motion/reveal'
import { Section, SectionHeader } from '@/components/ui/section'
import { principles } from '@/content/about'

export function PrinciplesSection() {
  return (
    <Section aria-labelledby="principles-title">
      <SectionHeader align="left" eyebrow="Principles" titleId="principles-title" title="How I work" className="mb-8 md:mb-10" />

      <RevealGroup as="ul" interval={0.05} className="grid gap-x-10 gap-y-5 sm:grid-cols-2 sm:gap-y-8 lg:grid-cols-3">
        {principles.map((principle) => (
          <RevealItem as="li" key={principle.title}>
            <h3 className="font-semibold tracking-tight">{principle.title}</h3>
            <p className="mt-1 leading-relaxed text-muted-foreground">{principle.description}</p>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  )
}
