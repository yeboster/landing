import { ArrowLink } from '@/components/ui/arrow-link'
import { focus, stack } from '@/content/now'

/** One row per focus, the job first, then the stack as the last row. */
export function FocusList() {
  return (
    <section aria-labelledby="focus-title" className="container pb-20 md:pb-28">
      {/* The page title already says it on screen. */}
      <h2 id="focus-title" className="sr-only">
        Work and side projects
      </h2>
      <ul className="divide-y divide-border border-y border-border">
        {focus.map((item) => (
          <li key={item.title} className="grid gap-x-14 gap-y-3 py-8 md:grid-cols-12 md:py-10">
            <h3 className="text-balance text-2xl font-semibold leading-tight tracking-[-0.02em] md:col-span-5 md:text-3xl">{item.title}</h3>
            <div className="md:col-span-7">
              <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">{item.description}</p>
              {item.link && (
                <ArrowLink href={item.link.href} className="mt-3 text-brand-ink">
                  {item.link.label}
                </ArrowLink>
              )}
            </div>
          </li>
        ))}
        <li className="grid gap-x-14 gap-y-3 py-8 md:grid-cols-12 md:items-baseline md:py-10">
          <h3 className="text-2xl font-semibold leading-tight tracking-[-0.02em] md:col-span-5 md:text-3xl">Current stack</h3>
          <p className="text-lg md:col-span-7">{stack.join(', ')}</p>
        </li>
      </ul>
    </section>
  )
}
