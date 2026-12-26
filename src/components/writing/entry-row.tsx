import Link from 'next/link'

/** One entry in an index: the whole row opens it. */
export function EntryRow({ href, title, description, meta }: { href: string; title: string; description?: string; meta: React.ReactNode }) {
  return (
    <article className="group relative grid gap-x-14 gap-y-2 py-8 md:grid-cols-12 md:py-10">
      <div className="text-muted-foreground md:col-span-3 md:pt-1.5">{meta}</div>
      <div className="md:col-span-9">
        <h3 className="text-balance text-2xl font-semibold leading-tight tracking-[-0.02em] md:text-3xl">
          {/* The ::after stretches the link over the row, so the whole entry is one target. */}
          <Link href={href} className="rounded-sm decoration-2 underline-offset-[6px] after:absolute after:inset-0 group-hover:underline">
            {title}
          </Link>
        </h3>
        {description ? <p className="mt-2 max-w-2xl text-lg leading-relaxed text-muted-foreground">{description}</p> : null}
      </div>
    </article>
  )
}
