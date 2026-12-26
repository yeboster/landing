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
      <dl className="grid gap-6 border-t border-border pt-8 md:grid-cols-3 md:gap-8 md:pt-10">
        {parts.map(({ key, label }) => (
          <div key={key}>
            <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-brand-ink">{label}</dt>
            <dd className="mt-2 leading-relaxed text-foreground md:mt-3">{summary[key]}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
