import { ogImage, size, contentType } from '@/lib/og'
import { site } from '@/lib/site'

export { size, contentType }
export const alt = `${site.person} — ${site.role} at ${site.company}`

export default function Image() {
  // The pitch leads: the card already carries the name, and so does the link's own title.
  return ogImage({ title: site.pitch, subtitle: site.availability.label })
}
