import { profile } from '@/lib/portfolio-data'
import { SectionHeading } from './section-heading'
import { WindowCard } from './window-card'

export function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20">
      <SectionHeading index="03." title="sobre mí" path="~/about.md" />
      <div className="grid gap-6 lg:grid-cols-2">
        <WindowCard title="cat about.md" command="cat about.md">
          <div className="flex flex-col gap-3 leading-relaxed text-muted-foreground">
            {profile.bio.map((line, i) => (
              <p key={i} className="text-pretty">
                {line}
              </p>
            ))}
          </div>
        </WindowCard>

        <WindowCard title="whoami --verbose" command="whoami --verbose">
          <ul className="flex flex-col gap-3">
            {[
              ['name', profile.name],
              ['handle', `@${profile.handle}`],
              ['role', profile.role],
              ['location', profile.location],
              ['distro', profile.distro],
              ['status', profile.uptime],
              [
                'langs',
                profile.languages
                  .map((l) => `${l.name} (${l.level})`)
                  .join(', '),
              ],
            ].map(([k, v]) => (
              <li key={k} className="flex items-center gap-3">
                <span className="w-20 shrink-0 text-chart-3">{k}</span>
                <span className="text-muted-foreground">=</span>
                <span className="text-foreground">{v}</span>
              </li>
            ))}
          </ul>
        </WindowCard>
      </div>
    </section>
  )
}
