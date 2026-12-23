import type { CSSProperties } from 'react'
import { content, ui, type Lang } from '@/lib/i18n'
import { useLightUp } from './use-reveal'

export function About({ lang, paused }: { lang: Lang; paused: boolean }) {
  const t = ui[lang]
  const { profile, experience, education } = content[lang]
  const phrase = useLightUp<HTMLParagraphElement>(paused)
  const job = experience.find((item) => item.current)
  const [degree] = education
  // En inglés el nivel va delante: "Native Spanish".
  const [first, second] = profile.languages.map((item) =>
    lang === 'en'
      ? `${item.level} ${item.name}`
      : `${item.name} ${item.level.toLowerCase()}`,
  )
  const facts = [
    job && { term: t.now, main: job.role, detail: job.company },
    {
      term: t.educationTitle,
      main: degree.degree,
      detail: degree.institution,
    },
    { term: t.languages, main: first, detail: second },
  ].filter((fact) => !!fact)

  return (
    <section
      id="sobre-mi"
      className="section"
      tabIndex={-1}
      aria-labelledby="sobre-mi-titulo"
    >
      <div className="section-inner">
        <h2 id="sobre-mi-titulo" className="about-title">
          {t.aboutTitle}
        </h2>
        <p ref={phrase} className="about-lead">
          <span className="sr-only">{profile.about.lead}</span>
          <span aria-hidden="true">
            {profile.about.lead.split(' ').map((word, i) => (
              <span key={i}>
                <span
                  className="about-word"
                  style={{ '--i': i } as CSSProperties}
                >
                  {word}
                </span>{' '}
              </span>
            ))}
          </span>
        </p>
        <p className="about-support">{profile.about.support}</p>
        <dl className="about-facts">
          {facts.map((fact) => (
            <div key={fact.term}>
              <dt className="mono">{fact.term}</dt>
              <dd>
                <strong>{fact.main}</strong>
                <span>{fact.detail}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
