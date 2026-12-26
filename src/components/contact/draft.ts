import { site } from '@/lib/site'

/** What the visitor has typed. Blank fields are left out. */
export type Draft = Partial<Record<(typeof FIELDS)[number], string>>

/** A project a case study can send someone here about. */
export type Topic = { slug: string; title: string }

export const FIELDS = ['name', 'email', 'company', 'timeline', 'message'] as const

const KEY = 'contact-draft'

/** Some mail apps cut or refuse a longer link. */
const MAX_MAILTO = 1900

/**
 * The draft lives in sessionStorage: it survives a reload, a phone dropping the
 * tab from memory and a detour to another page, and goes when the tab closes,
 * so nobody's email address is left behind on a shared computer. Storage can be
 * blocked, in which case the form works without it.
 */
export function readDraft(): Draft {
  try {
    const stored: unknown = JSON.parse(sessionStorage.getItem(KEY) ?? 'null')
    if (typeof stored !== 'object' || stored === null) return {}
    const values = stored as Record<string, unknown>
    return Object.fromEntries(FIELDS.flatMap((field) => (typeof values[field] === 'string' ? [[field, values[field]]] : [])))
  } catch {
    return {}
  }
}

export function saveDraft(draft: Draft) {
  try {
    const filled = Object.entries(draft).filter(([, value]) => value?.trim())
    if (filled.length) sessionStorage.setItem(KEY, JSON.stringify(Object.fromEntries(filled)))
    else sessionStorage.removeItem(KEY)
  } catch {
    // Blocked or full: the text is still in the form.
  }
}

export const clearDraft = () => saveDraft({})

/** The first words of a message that started on a case study (`/contact?about=<slug>`), else ''. */
export function opener(search: string, topics: Topic[]) {
  const about = new URLSearchParams(search).get('about')
  const topic = topics.find(({ slug }) => slug === about)
  return topic ? `I read about ${topic.title}. ` : ''
}

/** An email holding what was typed, so falling back to it does not mean starting again. */
export function mailtoHref({ name, company, timeline, message = '' }: Draft) {
  const details = [name, company, timeline && `Timeline: ${timeline}`].filter(Boolean).join('\r\n')
  const link = (body: string) => {
    const subject = encodeURIComponent(`New message from ${new URL(site.siteUrl).host}`)
    return `mailto:${site.email}?subject=${subject}${body && `&body=${encodeURIComponent(body)}`}`
  }
  const full = link([message.replace(/\r?\n/g, '\r\n'), details].filter(Boolean).join('\r\n\r\n'))
  return full.length <= MAX_MAILTO ? full : link(details)
}
