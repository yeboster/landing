import { Section, SectionTitle } from '@/components/ui/section'
import { skills } from '@/content/about'

/** Skills as plain sentences in a table: they scan faster than a cloud of chips. */
export function SkillsSection() {
  return (
    <Section tone="subtle" aria-labelledby="skills-title">
      <SectionTitle id="skills-title">What I work with</SectionTitle>
      <dl className="divide-y divide-foreground/15 border-y border-foreground/15">
        {skills.map((group) => (
          <div key={group.title} className="grid gap-x-14 gap-y-1 py-6 md:grid-cols-12 md:items-baseline">
            <dt className="text-lg text-muted-foreground md:col-span-3">{group.title}</dt>
            <dd className="text-pretty text-2xl font-semibold leading-snug tracking-[-0.02em] md:col-span-9">{group.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
