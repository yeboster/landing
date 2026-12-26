/** The vertical line behind the career timeline, drawn in brand colour by scroll position. CSS only. */
export function TimelineRail({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      <span aria-hidden className="absolute bottom-3 left-[7px] top-3 w-px bg-border" />
      <span aria-hidden className="scroll-draw absolute bottom-3 left-[7px] top-3 w-px origin-top bg-brand" />
      {children}
    </div>
  )
}
