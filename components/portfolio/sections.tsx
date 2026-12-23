import type { ReactNode } from 'react'
import { content, ui, type Lang } from '@/lib/i18n'
import { Experience } from './experience'

export function SectionHead({ title, lead }: { title: string; lead?: string }) {
  return (
    <header className="section-head">
      <h2 className="section-title">{title}</h2>
      {lead && <p className="section-lead">{lead}</p>}
    </header>
  )
}

// La misma fila para sobre mí y habilidades.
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
      <Experience lang={lang} />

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
