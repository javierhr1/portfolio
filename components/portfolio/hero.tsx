import { useEffect, useState } from 'react'
import type { useHorizon } from '@/components/horizon/use-horizon'
import { content, ui, type Lang } from '@/lib/i18n'

function PanamaClock() {
  const [time, setTime] = useState('--:--')
  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'America/Panama',
      hour: '2-digit',
      minute: '2-digit',
    })
    const update = () => setTime(format.format(new Date()))
    update()
    const id = setInterval(update, 30000)
    return () => clearInterval(id)
  }, [])
  return <time>{time} EST</time>
}

// Los ids y clases de la portada son el contrato con el motor y `hero.css`.
export function Hero({
  lang,
  horizon,
}: {
  lang: Lang
  horizon: ReturnType<typeof useHorizon>
}) {
  const t = ui[lang]
  const { profile } = content[lang]
  const [first, ...rest] = profile.name.split(' ')

  return (
    <div className="hero-runway">
      <section
        ref={horizon.heroRef}
        id="inicio"
        className="hero"
        aria-label={t.hero}
      >
        <canvas
          ref={horizon.canvasRef}
          id="horizon-canvas"
          aria-hidden="true"
        />
        <div className="hero-fallback" aria-hidden="true" />
        <div
          ref={horizon.loaderRef}
          id="loader-overlay"
          className="loader-overlay"
          hidden
        >
          <div className="loader-readout">
            <span
              ref={horizon.counterRef}
              id="loader-counter"
              className="loader-counter"
              aria-hidden="true"
            >
              000
            </span>
            <span className="mono loader-skip">{t.skipLoader}</span>
          </div>
        </div>
        <div className="hero-core">
          <h1 className="hero-name">
            <span>{first}</span> <span>{rest.join(' ')}</span>
          </h1>
          <p className="hero-role mono">{profile.role}</p>
          <div className="hero-actions">
            <a href="#proyectos" className="btn btn-primary">
              {t.viewProjects}
            </a>
            <a href="#contacto" className="btn btn-secondary">
              {t.getInTouch}
            </a>
          </div>
        </div>
        <div
          className="corner-mark corner-left mono"
          role="group"
          aria-label={t.localTime}
        >
          <span>{t.country}</span>
          <span className="corner-sep" aria-hidden="true">
            ·
          </span>
          <PanamaClock />
        </div>
        <div className="corner-mark corner-right mono">
          <span>{lang.toUpperCase()}</span>
          <span className="corner-sep scroll-cue" aria-hidden="true">
            ·
          </span>
          <span className="scroll-cue">{t.scrollHint}</span>
        </div>
      </section>
    </div>
  )
}
