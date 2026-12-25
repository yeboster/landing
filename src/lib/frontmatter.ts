/** A quote strips only when it wraps the whole value: `"Fast" and "correct"` keeps its quotes. */
const QUOTED = /^(["'])((?:(?!\1).)*)\1$/

/**
 * Frontmatter for this site's fixed content schemas: `key: value` pairs, plus
 * inline `[a, b]` lists and true/false. Not a general YAML parser and not
 * trying to be — each content module validates the fields it needs right
 * after parsing, so a malformed file fails the build loudly rather than
 * publishing something wrong.
 */
export function parseFrontmatter(raw: string): {
  data: Record<string, unknown>
  content: string
} {
  // Normalise line endings first: a file saved on Windows would otherwise
  // skip the frontmatter match and publish its own header as body text.
  const source = raw.replace(/\r\n?/g, '\n')
  const match = source.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  if (!match) return { data: {}, content: source }

  const data: Record<string, unknown> = {}
  for (const line of match[1].split('\n')) {
    const pair = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/)
    if (!pair) continue
    const [, key] = pair
    const value = pair[2].trim()

    // Quoting is how a value that looks like a boolean or a list stays text.
    if (QUOTED.test(value)) data[key] = value.replace(QUOTED, '$2')
    else if (value === 'true' || value === 'false') data[key] = value === 'true'
    else if (/^\[.*\]$/.test(value)) {
      data[key] = value
        .slice(1, -1)
        .split(',')
        .map((item) => item.trim().replace(QUOTED, '$2'))
        .filter(Boolean)
    } else data[key] = value
  }
  return { data, content: match[2] }
}
