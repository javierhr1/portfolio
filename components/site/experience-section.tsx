import { experience } from '@/lib/portfolio-data'
import { SectionHeading } from './section-heading'
import { WindowCard } from './window-card'

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20"
    >
      <SectionHeading index="02." title="experiencia" path="~/career.log" />
      <WindowCard title="tail -f career.log" command="git log --oneline career">
        <ol className="relative flex flex-col gap-8 border-l border-border pl-6">
          {experience.map((job) => (
            <li key={`${job.company}-${job.period}`} className="relative">
              <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-background bg-primary" />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold text-foreground">
                  {job.role}
                  <span className="text-primary"> @ {job.company}</span>
                </h3>
                <span className="text-xs text-muted-foreground">
                  {job.period} · {job.location}
                </span>
              </div>
              <ul className="mt-2 flex flex-col gap-1.5">
                {job.points.map((pt, i) => (
                  <li
                    key={i}
                    className="flex gap-2 text-sm leading-relaxed text-muted-foreground"
                  >
                    <span className="text-chart-3">-</span>
                    <span className="text-pretty">{pt}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-chart-2">
                {job.stack.join(' · ')}
              </p>
            </li>
          ))}
        </ol>
      </WindowCard>
    </section>
  )
}
