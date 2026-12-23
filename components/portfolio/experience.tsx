import { content, ui, type Lang } from '@/lib/i18n'
import { SectionHead } from './sections'

// La tira de Formación abarca las dos etapas.
const YEARS = [2019, 2020, 2021, 2022, 2023, 2024, 2025]

function YearStrip({ period }: { period: string }) {
  const [from, to] = period.split('—').map(Number)
  return (
    <ol className="years mono" aria-hidden="true">
      {YEARS.map((year) => (
        <li key={year} data-on={year >= from && year <= to ? '' : undefined}>
          {(year === from || year === to) && <span>{year}</span>}
        </li>
      ))}
    </ol>
  )
}

// Anillo de segmentos, como el agujero de la portada. Entero si está
// completada; si no, tenue con una luz corta que lo recorre.
function Seal({ done }: { done: boolean }) {
  const ring = { cx: 22, cy: 22, r: 18, pathLength: 120 }
  return (
    <svg
      className="seal"
      viewBox="0 0 44 44"
      data-done={done ? '' : undefined}
      aria-hidden="true"
    >
      <circle className="seal-ring" {...ring} strokeDasharray="7 3" />
      {!done && (
        <g className="seal-light">
          <circle {...ring} strokeDasharray="7 113" />
          <circle {...ring} strokeDasharray="7 113" strokeDashoffset="10" />
        </g>
      )}
    </svg>
  )
}

export function Experience({ lang }: { lang: Lang }) {
  const t = ui[lang]
  const data = content[lang]

  return (
    <section id="experiencia" className="section">
      <div className="section-inner">
        <SectionHead title={t.experienceTitle} />

        <h3 className="sr-only">{t.workTitle}</h3>
        <ol className="timeline">
          {data.experience.map((job) => {
            const [start, end] = job.period.split(' — ')
            return (
              <li
                key={job.company}
                className="job"
                data-current={job.current ? '' : undefined}
              >
                <p className="job-when mono">
                  <span>
                    {start} — {job.current ? <strong>{end}</strong> : end}
                  </span>
                  <span>{job.location}</span>
                </p>
                <span className="job-mark" aria-hidden="true">
                  <span className="job-rail">
                    <span className="job-lit" />
                  </span>
                  <span className="job-node" />
                </span>
                <div className="job-body">
                  <h4>{job.role}</h4>
                  <p className="job-company">{job.company}</p>
                  <ul className="job-points">
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <ul className="project-stack" aria-label={t.stack}>
                    {job.stack.map((item) => (
                      <li key={item} className="mono">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            )
          })}
        </ol>

        <h3 className="row-heading mono">{t.educationTitle}</h3>
        <ul className="study-grid">
          {data.education.map((item) => (
            <li key={item.degree} className="panel">
              <p className="panel-kicker mono">{item.level}</p>
              <h4>{item.degree}</h4>
              <p className="panel-sub">{item.institution}</p>
              <p className="panel-meta mono">{item.period}</p>
              <YearStrip period={item.period} />
            </li>
          ))}
        </ul>

        <h3 className="row-heading mono">{t.certificationsTitle}</h3>
        <ul className="cert-grid">
          {data.certifications.map((item) => {
            const done = item.status === 'completed'
            return (
              <li key={item.name} className="panel">
                <div className="cert-head">
                  <Seal done={done} />
                  <p className="panel-kicker mono">
                    {done ? t.completed : t.ongoing}
                  </p>
                </div>
                <h4>{item.name}</h4>
                <p className="panel-sub">{item.issuer}</p>
                <ul className="project-stack" aria-label={t.topics}>
                  {item.topics.map((topic) => (
                    <li key={topic} className="mono">
                      {topic}
                    </li>
                  ))}
                </ul>
                {item.date && <p className="panel-meta mono">{item.date}</p>}
                {item.url && (
                  <a
                    className="text-action"
                    href={item.url}
                    target="_blank"
                    rel="noopener"
                  >
                    {t.credential}
                  </a>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
