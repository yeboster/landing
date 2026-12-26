import type { Project } from '@/lib/projects-data'

/** Text inside a disc: a name, and what it is built with under it. */
function Label({ x, y, name, note }: { x: number; y: number; name: string; note?: string }) {
  return (
    <text x={x} textAnchor="middle" fill="#fff" fontSize="19" fontWeight="600" letterSpacing="-0.3">
      <tspan x={x} y={note ? y - 1 : y + 7}>
        {name}
      </tspan>
      {note && (
        <tspan x={x} y={y + 19} fontSize="14" fontWeight="500" letterSpacing="0">
          {note}
        </tspan>
      )}
    </text>
  )
}

/** Three layers that share an edge each, with one line running through them: the front ends call the SDK, the SDK the contracts. */
function MetaNames() {
  return (
    <>
      <circle cx="92" cy="180" r="84" className="fill-poster" />
      <circle cx="388" cy="180" r="84" className="fill-poster" />
      <circle cx="240" cy="180" r="84" className="fill-poster-disc" />
      <g fill="none" stroke="currentColor" strokeWidth="2.5">
        <path pathLength={1} d="M92 96a74 74 0 0 1 148 0" />
        <path pathLength={1} d="M240 264a74 74 0 0 0 148 0" />
      </g>
      <Label x={90} y={180} name="Front ends" note="Svelte, React" />
      <Label x={240} y={180} name="SDK" note="TypeScript" />
      <Label x={390} y={180} name="Contracts" note="Rust" />
    </>
  )
}

/** Flux in the middle: it watches Git and moves the cluster towards it. Ansible only installs Flux. */
function GitOps() {
  return (
    <>
      <g fill="none" stroke="currentColor" strokeWidth="2.5">
        <path pathLength={1} d="M240 180a84 84 0 0 0-168 0" />
        <path pathLength={1} d="M240 180a84 84 0 0 0 168 0" />
      </g>
      <path d="M352 66 285 135" fill="none" stroke="currentColor" strokeWidth="2.5" strokeDasharray="3 8" strokeLinecap="round" />
      <circle cx="72" cy="180" r="62" className="fill-poster" />
      <circle cx="240" cy="180" r="62" className="fill-poster-disc" />
      <circle cx="408" cy="180" r="62" className="fill-poster" />
      <g fill="currentColor" fontSize="15" fontWeight="500">
        <text x="156" y="82" textAnchor="middle">
          watches
        </text>
        <text x="324" y="290" textAnchor="middle">
          reconciles
        </text>
        <text x="362" y="58">
          Ansible, once
        </text>
      </g>
      <Label x={72} y={180} name="Git" />
      <Label x={240} y={180} name="Flux" />
      <Label x={408} y={180} name="Cluster" note="Talos" />
    </>
  )
}

/** Keyed by project slug. The text says what the drawing shows; it comes from the case studies. */
const diagrams: Record<string, { Drawing: () => React.ReactNode; text: string }> = {
  'meta-names': {
    Drawing: MetaNames,
    text: 'Three layers: front ends in Svelte and React, an SDK in TypeScript, and contracts in Rust.',
  },
  'gitops-k8s-cluster': {
    Drawing: GitOps,
    text: 'Flux watches Git and reconciles the Talos cluster towards it. Ansible installs Flux once.',
  },
}

/** How a project fits together, drawn with the logo's discs and arcs. Nothing for a project without a drawing. */
export function ProjectDiagram({ slug, className }: { slug: Project['slug']; className?: string }) {
  const diagram = diagrams[slug]
  if (!diagram) return null
  return (
    <svg viewBox="0 0 480 360" role="img" aria-label={diagram.text} className={className}>
      <diagram.Drawing />
    </svg>
  )
}
