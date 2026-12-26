import type { Summary } from '@/lib/projects'

const parts = [
  { key: 'problem', label: 'Problem' },
  { key: 'approach', label: 'Approach' },
  { key: 'result', label: 'Result' },
] as const

/** The whole case study in three sentences, ahead of the details, for someone deciding whether to read on. */
export function CaseStudySummary({ summary }: { summary: Summary }) {
  return (
    <section aria-labelledby="summary-title">
      <h2 id="summary-title" className="sr-only">
        In short
      </h2>
      <dl className="grid gap-8 md:grid-cols-3 md:gap-12">
        {parts.map(({ key, label }) => (
          <div key={key} className="border-t-2 border-foreground pt-4">
            <dt className="text-xl font-semibold tracking-tight">{label}</dt>
            <dd className="mt-2 text-lg leading-relaxed text-muted-foreground">{summary[key]}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
