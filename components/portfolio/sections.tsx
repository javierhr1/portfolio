import type { ReactNode } from 'react'
import { content, ui, type Lang } from '@/lib/i18n'
import { Contact } from './contact'
import { Experience } from './experience'

export function SectionHead({ title }: { title: string }) {
  return (
    <header className="section-head">
      <h2 className="section-title">{title}</h2>
    </header>
  )
}

// Fila de Habilidades: categoría a un lado, contenido al otro.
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

      <Contact lang={lang} />
    </>
  )
}
