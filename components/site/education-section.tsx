import { education, certifications } from '@/lib/portfolio-data'
import { SectionHeading } from './section-heading'
import { WindowCard } from './window-card'

export function EducationSection() {
  return (
    <section
      id="education"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20"
    >
      <SectionHeading index="05." title="educación" path="~/academic.log" />
      <WindowCard
        title="cat academic.log"
        command="ls -la / diplomas && cat certs"
      >
        <div className="flex flex-col gap-6">
          {education.map((e) => (
            <div key={`${e.institution}-${e.degree}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold text-foreground">
                  {e.degree}
                </h3>
                <span className="text-xs text-muted-foreground">
                  {e.period}
                </span>
              </div>
              <p className="text-sm text-chart-3">{e.institution}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 border-t border-border pt-6">
          <h4 className="mb-3 text-sm font-semibold text-foreground">
            Certificaciones
          </h4>
          <ul className="flex flex-col gap-2">
            {certifications.map((c) => (
              <li key={c.name} className="flex items-center gap-3 text-sm">
                <span className="text-chart-3">
                  {c.status === 'in-progress' ? '◐' : '●'}
                </span>
                <span className="text-muted-foreground">{c.name}</span>
                {c.status === 'in-progress' && (
                  <span className="rounded-full bg-chart-3/15 px-2 py-0.5 text-[11px] text-chart-3">
                    en curso
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </WindowCard>
    </section>
  )
}
