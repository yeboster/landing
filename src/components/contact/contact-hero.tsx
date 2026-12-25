import { Aurora } from '@/components/aurora'
import { AvailabilityBadge } from '@/components/availability-badge'
import { Reveal } from '@/components/motion/reveal'
import { SplitText } from '@/components/split-text'
import { Eyebrow } from '@/components/ui/eyebrow'
import { site } from '@/lib/site'

export function ContactHero() {
  return (
    <section className="relative w-full pb-12 pt-32 md:pb-14 md:pt-40">
      <Aurora maxOffset={14} />

      <div className="container relative z-10 flex max-w-3xl flex-col items-center text-center">
        <Reveal immediate>
          <Eyebrow>Contact</Eyebrow>
        </Reveal>
        <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl" aria-label="Let's connect">
          <SplitText text="Let's" by="word" />{' '}
          <em className="font-serif font-normal italic">
            <SplitText text="connect" by="word" gradient />
          </em>
        </h1>
        <Reveal immediate delay={0.1}>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{site.availability.detail}</p>
        </Reveal>
        <Reveal immediate delay={0.16} className="mt-6">
          <AvailabilityBadge />
        </Reveal>
      </div>
    </section>
  )
}
