import { Section, SectionTitle } from '@/components/ui/section'
import { principles } from '@/content/about'

export function PrinciplesSection() {
  return (
    <Section aria-labelledby="principles-title">
      <SectionTitle id="principles-title">How I work</SectionTitle>
      <ul className="grid gap-x-14 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
        {principles.map((principle) => (
          <li key={principle.title}>
            <h3 className="text-xl font-semibold tracking-tight">{principle.title}</h3>
            <p className="mt-1.5 text-lg leading-relaxed text-muted-foreground">{principle.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
