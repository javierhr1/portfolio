'use client'

import { useState } from 'react'
import { useHorizon } from '@/components/horizon/use-horizon'
import { content, ui, type Lang } from '@/lib/i18n'
import { LANG_COOKIE } from '@/lib/preferences'
import { About } from './about'
import { CaseDialog } from './case-dialog'
import { Hero } from './hero'
import { ProjectCard } from './project-card'
import { SectionHead, Sections } from './sections'
import { TopBar } from './top-bar'

export function Portfolio({ initialLang }: { initialLang: Lang }) {
  const [lang, setLang] = useState(initialLang)
  const [paused, setPaused] = useState(false)
  const [openId, setOpenId] = useState<string | null>(null)
  const horizon = useHorizon(paused)
  const t = ui[lang]
  const data = content[lang]

  const toggleLang = () => {
    const next: Lang = lang === 'es' ? 'en' : 'es'
    setLang(next)
    document.documentElement.lang = next
    document.title = ui[next].title
    document.cookie = `${LANG_COOKIE}=${next};path=/;max-age=31536000;samesite=lax`
  }

  return (
    <>
      <a href="#sobre-mi" className="skip-link">
        {t.skip}
      </a>
      <TopBar
        lang={lang}
        theme={horizon.theme}
        paused={paused}
        onToggleLang={toggleLang}
        onToggleTheme={horizon.toggleTheme}
        onTogglePause={() => setPaused((value) => !value)}
      />
      <main>
        <Hero lang={lang} horizon={horizon} />
        <About lang={lang} paused={paused} />
        <section id="proyectos" className="section">
          <div className="section-inner">
            <SectionHead title={t.projectsTitle} />
            {data.projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                lang={lang}
                onOpen={setOpenId}
              />
            ))}
          </div>
        </section>
        <Sections lang={lang} />
      </main>
      <CaseDialog
        project={data.projects.find((project) => project.id === openId)}
        lang={lang}
        onClose={() => setOpenId(null)}
      />
    </>
  )
}
