export function SectionHeading({
  index,
  title,
  path,
}: {
  index: string
  title: string
  path: string
}) {
  return (
    <div className="mb-8 flex items-baseline gap-3">
      <span className="font-mono text-sm text-primary">{index}</span>
      <h2 className="font-mono text-2xl font-bold tracking-tight text-foreground md:text-3xl">
        {title}
      </h2>
      <span className="hidden font-mono text-xs text-muted-foreground sm:inline">
        {path}
      </span>
    </div>
  )
}
