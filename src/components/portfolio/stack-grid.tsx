import { skills } from './data'

export function StackGrid() {
  return (
    <ul className="grid gap-x-12 gap-y-10 md:grid-cols-3">
      {skills.map(({ title, description, tags }) => (
        <li key={title} className="border-t-2 border-foreground pt-5">
          <h3 className="text-2xl font-semibold tracking-[-0.02em]">{title}</h3>
          <p className="mt-2 text-lg leading-relaxed text-muted-foreground">{description}</p>
          <p className="mt-3 font-medium">{tags.join(', ')}</p>
        </li>
      ))}
    </ul>
  )
}
