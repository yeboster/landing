import { cn } from '@/lib/utils'

interface SplitTextProps {
  text: string
  /** Seconds between tokens. Defaults to 0.04 for words, 0.025 for letters. */
  stagger?: number
  /** "word" or "letter" splitting. */
  by?: 'word' | 'letter'
  /**
   * Paint the text with the brand gradient. Prefer this over wrapping
   * SplitText in a `bg-clip-text` span: each token carries its own slice of
   * the gradient, so letters stay visible while they animate (Chrome drops
   * animated children of a `background-clip: text` parent) and the last
   * letter of an italic word is never clipped to transparent.
   */
  gradient?: boolean
  className?: string
}

/** Upper bound for the whole stagger, so long headings still land quickly. */
const MAX_SPREAD = 0.3

/** Gives token `i` of `n` its slice of one continuous gradient. */
function gradientSlice(i: number, n: number): React.CSSProperties {
  return {
    backgroundSize: `${n * 100}% 100%`,
    backgroundPosition: `${n > 1 ? (i / (n - 1)) * 100 : 0}% 0`,
  }
}

/**
 * Splits text into words or letters and reveals them with a short, staggered
 * rise. The motion is the CSS `.enter` entrance, so a headline starts to appear
 * with the first paint and needs no JavaScript; globals.css switches it off
 * under reduced motion. Screen readers get the plain text once; the animated
 * tokens are hidden from them.
 */
export function SplitText({ text, stagger, by = 'word', gradient = false, className }: SplitTextProps) {
  const words = text.split(' ')
  const count = by === 'letter' ? text.replace(/ /g, '').length : words.length
  const requested = stagger ?? (by === 'letter' ? 0.025 : 0.04)
  const step = count > 1 ? Math.min(requested, MAX_SPREAD / (count - 1)) : requested

  // Italic glyphs overhang their box; the padding keeps that overhang inside
  // the painted gradient and the negative margin keeps the spacing unchanged.
  const tokenClass = cn('enter inline-block [--enter-y:0.3em]', gradient && 'text-gradient-brand -mr-[0.08em] pr-[0.08em]')

  let index = 0
  const token = (content: string, key: string) => {
    const i = index++
    return (
      <span
        key={key}
        className={tokenClass}
        style={{ animationDelay: `${(i * step).toFixed(3)}s`, ...(gradient && gradientSlice(i, count)) }}
      >
        {content}
      </span>
    )
  }

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <span key={`${word}-${w}`}>
            {by === 'letter' ? (
              // Keep a word's letters together so lines only break between words.
              <span className="inline-block whitespace-nowrap">
                {Array.from(word).map((char, c) => token(char, `${char}-${c}`))}
              </span>
            ) : (
              token(word, word)
            )}
            {w < words.length - 1 ? ' ' : null}
          </span>
        ))}
      </span>
    </span>
  )
}
