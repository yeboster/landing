import { ArrowRight } from 'lucide-react'

import { Availability } from '@/components/ui/availability'
import { ButtonLink } from '@/components/ui/button'
import { Mark } from '@/components/ui/mark'
import { site } from '@/lib/site'

/**
 * Name, pitch, next steps, and the logo at poster size. The drawing is placed
 * from the name, never from the window, so its lines can't run through the
 * letters: above the name on phones (its loops end at 74% of its height), beside
 * it from `sm` ("Vaccari" is 3.25 times as wide as its font size).
 */
export function Hero() {
  const [first, ...rest] = site.person.split(' ')
  return (
    <section
      aria-labelledby="hero-title"
      className="poster relative isolate flex min-h-[min(100svh,60rem)] flex-col overflow-hidden [--name:22vw] sm:[--name:clamp(5rem,13vw,12rem)]"
    >
      <div className="container flex flex-1 flex-col justify-end pb-12 pt-[78vw] sm:relative sm:pt-28 md:pb-16">
        <div className="relative sm:static">
          <div
            aria-hidden="true"
            className="absolute -right-[28vw] -top-[87vw] -z-10 w-[110vw] sm:right-auto sm:top-1/2 sm:w-[min(66vw,60rem)] sm:-translate-y-1/2 sm:[left:calc(var(--name)*3.25+4rem)] lg:[left:calc(var(--name)*3.25+6rem)]"
          >
            <div className="mark-turn">
              <Mark stroke={9} discClassName="fill-poster-disc" draw className="w-full" />
            </div>
          </div>
          <h1 id="hero-title" className="enter text-[length:var(--name)] font-semibold leading-[0.84] tracking-[-0.055em]">
            {first} <br />
            {rest.join(' ')}
          </h1>
        </div>
        <div className="enter-group mt-8 sm:max-w-[22.5rem] md:mt-10 lg:max-w-xl" style={{ '--enter-delay': '0.08s' } as React.CSSProperties}>
          <p className="text-balance text-xl font-medium leading-snug md:text-[1.75rem]">{site.pitch}</p>
          <p className="mt-3 text-lg">
            {site.role} at {site.company}, {site.location}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <ButtonLink href="/portfolio" variant="light" size="lg">
              See the work
              <ArrowRight aria-hidden="true" className="transition-transform duration-300 group-hover/button:translate-x-0.5" />
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline" size="lg">
              Get in touch
            </ButtonLink>
          </div>
          <Availability className="mt-7" />
        </div>
      </div>
    </section>
  )
}
