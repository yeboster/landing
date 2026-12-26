import { ogImage, size, contentType } from '@/lib/og'
import { site } from '@/lib/site'

export { size, contentType }
export const alt = `${site.person} — Selected work`

export default function Image() {
  return ogImage({ title: 'Selected work', subtitle: 'Case studies and open source: Rust, TypeScript and Kubernetes.' })
}
