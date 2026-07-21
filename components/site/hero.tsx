import { profile } from '@/lib/portfolio-data'

const statusChips: [string, string][] = [
  ['', profile.distro],
  ['wm', profile.wm],
  ['shell', profile.shell],
  ['geo', profile.location],
]

export function Hero() {
  return (
    <section
      id="home"
      className="relative mx-auto flex min-h-screen max-w-4xl flex-col justify-center px-4 pb-16 pt-28 text-center md:pt-32"
    >
      {/* badge de disponibilidad */}
      <div className="mx-auto mb-8 flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5 font-mono text-xs text-muted-foreground">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
        </span>
        disponible para nuevos proyectos
      </div>

      <p className="mb-4 font-mono text-sm text-primary">
        {'// hola mundo, soy'}
      </p>

      <h1 className="text-balance font-mono text-5xl font-bold leading-tight tracking-tight text-foreground sm:text-6xl md:text-7xl">
        {profile.name}
      </h1>

      <p className="mt-4 font-mono text-lg text-chart-2 md:text-2xl">
        {profile.role}
      </p>

      <p className="mx-auto mt-6 max-w-xl text-pretty leading-relaxed text-muted-foreground md:text-lg">
        {profile.tagline}
      </p>

      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <a
          href="#projects"
          className="rounded-full bg-primary px-6 py-3 font-mono text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          ver proyectos
        </a>
        <a
          href="/cv.pdf"
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-border bg-secondary/50 px-6 py-3 font-mono text-sm text-foreground transition-colors hover:bg-secondary"
        >
          descargar CV
        </a>
        <a
          href="#terminal"
          className="rounded-full border border-border bg-secondary/50 px-6 py-3 font-mono text-sm text-foreground transition-colors hover:bg-secondary"
        >
          abrir terminal
        </a>
      </div>

      {/* barra de estado tipo Celestia */}
      <div className="mx-auto mt-12 flex max-w-2xl flex-wrap items-center justify-center gap-2 font-mono text-xs">
        {statusChips.map(([k, v]) => (
          <span
            key={v}
            className="glass inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-muted-foreground"
          >
            {k && <span className="text-chart-3">{k}</span>}
            <span className="text-foreground">{v}</span>
          </span>
        ))}
      </div>
    </section>
  )
}
