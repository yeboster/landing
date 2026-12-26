import { ImageResponse } from 'next/og'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

import { site, siteUrl } from '@/lib/site'

/**
 * Shared Open Graph card renderer. Every page's `opengraph-image.tsx` is a
 * thin wrapper around this, so the cards stay one visual system and a design
 * change happens in a single place.
 */

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/* Satori can't read CSS variables: these mirror `--poster` and `--poster-disc` (light) in globals.css. */
const color = { ground: '#8f438d', disc: '#72316f', text: '#ffffff' }

const read = (...path: string[]) => readFileSync(join(process.cwd(), ...path))

/** The site's typeface, from the repo: the build must not depend on a font host being up. */
const fonts = ([400, 700] as const).map((weight) => ({
  name: 'Schibsted Grotesk',
  data: read('src/lib/fonts', `schibsted-grotesk-${weight}.woff`),
  weight,
  style: 'normal' as const,
}))

/** The logo at poster size, as in ui/mark.tsx. */
const mark = `data:image/svg+xml;base64,${Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="26 26 1836 1836"><g fill="${color.disc}"><circle cx="944" cy="501" r="444"/><circle cx="944" cy="1388" r="444"/></g><g fill="none" stroke="#fff" stroke-width="9"><path d="M1387 1388a444 444 0 1 0-443-443"/><path d="M500 501a444 444 0 1 0 444 444"/></g></svg>`,
).toString('base64')}`

type Card = {
  title: string
  subtitle?: string
  /** Small label above the title, saying what kind of page this is. */
  eyebrow?: string
}

/** Large for a name, smaller for a sentence, so a long title stays within four lines. */
const titleSize = (title: string) => (title.length > 20 ? 68 : 128)

export function ogImage({ title, subtitle, eyebrow }: Card) {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: color.ground,
          color: color.text,
          padding: 64,
          position: 'relative',
          fontFamily: 'Schibsted Grotesk',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={mark} width={760} height={760} alt="" style={{ position: 'absolute', left: 716, top: -65 }} />

        <div style={{ display: 'flex', fontSize: 30, fontWeight: 700, letterSpacing: -0.5 }}>{site.person}</div>

        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 630 }}>
          {eyebrow ? <div style={{ marginBottom: 14, fontSize: 32, display: 'flex' }}>{eyebrow}</div> : null}
          <div
            style={{
              fontSize: titleSize(title),
              fontWeight: 700,
              letterSpacing: titleSize(title) * -0.045,
              lineHeight: 1,
              display: 'flex',
              textWrap: 'balance',
            }}
          >
            {title}
          </div>
          {subtitle ? (
            <div style={{ marginTop: 26, fontSize: 30, lineHeight: 1.35, display: 'flex', maxWidth: 580, textWrap: 'balance' }}>{subtitle}</div>
          ) : null}
          <div style={{ marginTop: 34, fontSize: 26, display: 'flex' }}>{`${new URL(siteUrl).host}  ·  ${site.role} at ${site.company}`}</div>
        </div>
      </div>
    ),
    { ...size, fonts },
  )
}
