import Link from 'next/link'

import { footerNav } from '@/components/chrome/nav-config'
import { PaletteHint } from '@/components/chrome/palette-trigger'
import { Mark } from '@/components/ui/mark'
import { site } from '@/lib/site'

const elsewhere = [
  { href: site.socials.github, label: 'GitHub' },
  { href: site.socials.gitlab, label: 'GitLab' },
  { href: site.socials.linkedin, label: 'LinkedIn' },
  { href: site.socials.twitter, label: 'Twitter' },
  { href: site.booking, label: 'Book a call' },
]

const linkClass = 'inline-block rounded-sm py-1 underline-offset-4 hover:underline'

export function Footer() {
  return (
    <footer aria-labelledby="footer-title" className="poster relative overflow-hidden">
      <h2 id="footer-title" className="sr-only">
        Site footer
      </h2>
      <div className="container">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 py-14 md:grid-cols-12 md:py-16">
          <div className="col-span-2 md:col-span-6">
            {/* The logo lying down: an 8 becomes "forever". */}
            <Mark stroke={34} discClassName="fill-poster-disc" className="size-28 rotate-90 md:size-36" />
            <p className="mt-6 text-xl font-semibold tracking-tight">{site.tagline}</p>
            <a href={`mailto:${site.email}`} className={`${linkClass} mt-1 text-lg`}>
              {site.email}
            </a>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <ul className="space-y-1 text-lg">
              {footerNav.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <ul aria-label="Elsewhere" className="space-y-1 text-lg md:col-span-3">
            {elsewhere.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {link.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 pb-8 text-sm">
          <p>
            © {new Date().getFullYear()} {site.person}, {site.role.toLowerCase()} in {site.location}
          </p>
          <p className="hidden md:block">
            <PaletteHint>Lost? Press</PaletteHint>
          </p>
        </div>
      </div>
    </footer>
  )
}
