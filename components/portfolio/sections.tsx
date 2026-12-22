import type { ReactNode } from 'react'
import { content, ui, type Lang } from '@/lib/i18n'

export function SectionHead({ title, lead }: { title: string; lead?: string }) {
  return (
    <header className="section-head">
      <h2 className="section-title">{title}</h2>
      {lead && <p className="section-lead">{lead}</p>}
    </header>
  )
}

// La misma fila para experiencia, formación, sobre mí y habilidades.
function Row({ aside, children }: { aside: ReactNode; children: ReactNode }) {
  return (
    <div className="row">
      <div className="row-aside mono">{aside}</div>
      <div className="row-body">{children}</div>
    </div>
  )
}

export function Sections({ lang }: { lang: Lang }) {
  const t = ui[lang]
  const data = content[lang]

  return (
    <>
      <section id="experiencia" className="section">
        <div className="section-inner">
          <SectionHead title={t.experienceTitle} lead={data.profile.location} />
          {data.experience.map((job) => (
            <Row
              key={job.company}
              aside={
                <>
                  <span>{job.period}</span>
                  <span>{job.location}</span>
                </>
              }
            >
              <h3>{job.role}</h3>
              <p className="row-accent">{job.company}</p>
              <ul className="row-points">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="row-stack mono">{job.stack.join(' · ')}</p>
            </Row>
          ))}
          <h3 className="row-heading mono">{t.educationTitle}</h3>
          {data.education.map((item) => (
            <Row key={item.degree} aside={item.period}>
              <h4>{item.degree}</h4>
              <p className="row-note">{item.institution}</p>
            </Row>
          ))}
          <h3 className="row-heading mono">{t.certificationsTitle}</h3>
          {data.certifications.map((item) => (
            <Row
              key={item.name}
              aside={item.status === 'in-progress' ? t.ongoing : t.completed}
            >
              <h4>{item.name}</h4>
            </Row>
          ))}
        </div>
      </section>

      <section id="sobre-mi" className="section">
        <div className="section-inner">
          <SectionHead title={t.aboutTitle} />
          <Row aside={data.profile.location}>
            {data.profile.bio.map((paragraph) => (
              <p key={paragraph} className="row-text">
                {paragraph}
              </p>
            ))}
          </Row>
          <Row aside={t.languages}>
            <p className="row-text">
              {data.profile.languages
                .map((item) => `${item.name} · ${item.level}`)
                .join(' / ')}
            </p>
          </Row>
        </div>
      </section>

      <section id="habilidades" className="section">
        <div className="section-inner">
          <SectionHead title={t.skillsTitle} />
          {data.skills.map((group) => (
            <Row key={group.category} aside={group.category}>
              <ul className="project-stack">
                {group.items.map((item) => (
                  <li key={item.name} className="mono">
                    {item.name}
                  </li>
                ))}
              </ul>
            </Row>
          ))}
        </div>
      </section>

      <footer id="contacto" className="section footer">
        <div className="section-inner">
          <SectionHead title={t.contactTitle} lead={t.contactLead} />
          <div className="contact-grid">
            {data.contacts.map((contact) => (
              <a
                key={contact.label}
                href={contact.href}
                className="contact-card"
                {...(contact.href.startsWith('http') && {
                  target: '_blank',
                  rel: 'noopener',
                })}
              >
                <span className="mono">{contact.label}</span>
                <strong>{contact.value}</strong>
              </a>
            ))}
            <a
              href="/cv.pdf"
              target="_blank"
              rel="noopener"
              className="contact-card"
            >
              <span className="mono">PDF</span>
              <strong>{t.downloadCv}</strong>
            </a>
          </div>
          <div className="footer-meta mono">
            <span>
              © {new Date().getFullYear()} {data.profile.name} · {t.country}
            </span>
            <a href="/licenses/ink-bleed.txt" target="_blank" rel="noopener">
              {t.credits}
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}
