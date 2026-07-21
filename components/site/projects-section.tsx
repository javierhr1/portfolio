import { projects, type Project } from '@/lib/portfolio-data'
import { SectionHeading } from './section-heading'
import { WindowCard } from './window-card'

const statusStyle: Record<Project['status'], string> = {
  deployed: 'bg-primary/15 text-primary',
  wip: 'bg-chart-3/15 text-chart-3',
  archived: 'bg-muted text-muted-foreground',
}

const statusLabel: Record<Project['status'], string> = {
  deployed: '● deployed',
  wip: '◐ wip',
  archived: '○ archived',
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20"
    >
      <SectionHeading index="04." title="proyectos" path="~/dev/projects" />
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <WindowCard key={p.name} title={`${p.name} — git`}>
            <div className="flex h-full flex-col">
              <div className="mb-3 flex items-start justify-between gap-3">
                <h3 className="text-base font-semibold text-foreground">
                  {p.name}
                </h3>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] ${statusStyle[p.status]}`}
                >
                  {statusLabel[p.status]}
                </span>
              </div>
              <p className="mb-4 text-pretty text-sm leading-relaxed text-muted-foreground">
                {p.description}
              </p>

              {p.stats && (
                <div className="mb-4 flex gap-6">
                  {p.stats.map((s) => (
                    <div key={s.label}>
                      <p className="text-base font-semibold text-primary">
                        {s.value}
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <div className="mb-4 flex flex-wrap gap-1.5">
                {p.stack.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-secondary px-2 py-0.5 text-[11px] text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex gap-4 pt-2 text-xs">
                {p.repo && (
                  <a
                    href={`https://${p.repo}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-primary transition-opacity hover:opacity-80"
                  >
                    {'> git clone'}
                  </a>
                )}
                {p.demo && (
                  <a
                    href={`https://${p.demo}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-chart-2 transition-opacity hover:opacity-80"
                  >
                    {'> open demo'}
                  </a>
                )}
              </div>
            </div>
          </WindowCard>
        ))}
      </div>
    </section>
  )
}
