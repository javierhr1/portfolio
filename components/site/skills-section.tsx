import { skills } from '@/lib/portfolio-data'
import { SectionHeading } from './section-heading'
import { WindowCard } from './window-card'

export function SkillsSection() {
  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20">
      <SectionHeading index="04." title="skills" path="~/.config/stack" />

      <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-muted-foreground">
        <span className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-primary" />
          stack principal
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full border border-border bg-secondary" />
          con experiencia
        </span>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {skills.map((group) => (
          <WindowCard
            key={group.category}
            title={`${group.category.toLowerCase()}.conf`}
          >
            <p className="mb-4 font-mono text-xs text-chart-3">{`[${group.category}]`}</p>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item.name}>
                  <span
                    className={
                      item.core
                        ? 'inline-flex items-center gap-1.5 rounded-md border border-primary/40 bg-primary/10 px-2.5 py-1 font-mono text-xs text-primary'
                        : 'inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary/60 px-2.5 py-1 font-mono text-xs text-foreground'
                    }
                  >
                    {item.core && (
                      <span
                        aria-hidden
                        className="inline-block h-1.5 w-1.5 rounded-full bg-primary"
                      />
                    )}
                    {item.name}
                  </span>
                </li>
              ))}
            </ul>
          </WindowCard>
        ))}
      </div>
    </section>
  )
}
