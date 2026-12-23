import { useEffect, useRef } from 'react'
import { ui, type Lang } from '@/lib/i18n'
import { profile } from '@/lib/portfolio-data'
import type { Theme } from '@/lib/preferences'

type Props = {
  lang: Lang
  theme: Theme
  paused: boolean
  onToggleLang(): void
  onToggleTheme(button: HTMLElement): void
  onTogglePause(): void
}

const stroke = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  'aria-hidden': true,
}

export function TopBar({
  lang,
  theme,
  paused,
  onToggleLang,
  onToggleTheme,
  onTogglePause,
}: Props) {
  const t = ui[lang]
  const barRef = useRef<HTMLElement>(null)

  // Sólida desde que Proyectos llega bajo la barra hasta el final de la página.
  useEffect(() => {
    const bar = barRef.current
    const content = document.getElementById('proyectos')
    if (!bar || !content) return
    const update = () =>
      bar.toggleAttribute(
        'data-solid',
        content.getBoundingClientRect().top <= bar.offsetHeight + 8,
      )
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update, { passive: true })
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const links = (
    <>
      <a href="#proyectos">{t.navProjects}</a>
      <a href="#experiencia">{t.navExperience}</a>
      <a href="/cv.pdf" target="_blank" rel="noopener">
        {t.navCv}
      </a>
      <a href="#contacto">{t.navContact}</a>
    </>
  )
  return (
    <header className="topbar" ref={barRef}>
      <a
        href="#inicio"
        className="brand mono"
        aria-label={`${profile.name} — ${t.home}`}
      >
        <span className="brand-dot" aria-hidden="true" />
        <span className="brand-text">{profile.name}</span>
      </a>
      <nav className="nav-links" aria-label={t.mainNav}>
        {links}
      </nav>
      <div className="nav-controls">
        <button
          type="button"
          className="ctrl-btn"
          aria-label={t.langAria}
          onClick={onToggleLang}
        >
          {t.langToggle}
        </button>
        <button
          type="button"
          className="ctrl-btn"
          aria-label={t.themeToggle}
          aria-pressed={theme === 'light'}
          onClick={(event) => onToggleTheme(event.currentTarget)}
        >
          <svg className="icon-moon" {...stroke}>
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
          </svg>
          <svg className="icon-sun" {...stroke}>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4m11.4-11.4 1.4-1.4" />
          </svg>
        </button>
        <button
          type="button"
          className="ctrl-btn"
          aria-label={paused ? t.playAria : t.pauseAria}
          data-paused={paused ? '1' : '0'}
          onClick={onTogglePause}
        >
          <svg className="icon-pause" {...stroke}>
            <path d="M9 5v14M15 5v14" />
          </svg>
          <svg
            className="icon-play"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M8 5.5v13l10-6.5L8 5.5Z" />
          </svg>
          <span className="pause-label">{paused ? t.play : t.pause}</span>
        </button>
        <button
          type="button"
          className="ctrl-btn menu-btn"
          aria-label={t.menu}
          popoverTarget="menu"
        >
          <svg {...stroke}>
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
        {/* Popover nativo: Escape, clic fuera y retorno del foco. */}
        <nav
          id="menu"
          popover="auto"
          className="menu-panel"
          aria-label={t.mainNav}
          onClick={(event) => {
            if ((event.target as Element).closest('a'))
              event.currentTarget.hidePopover()
          }}
          onBlur={(event) => {
            const next = event.relatedTarget
            if (next && !event.currentTarget.contains(next))
              event.currentTarget.hidePopover()
          }}
          ref={(menu) => {
            // Al abrir, el navegador enfoca el elemento con `autofocus`.
            menu?.querySelector('a')?.setAttribute('autofocus', '')
          }}
        >
          {links}
        </nav>
      </div>
    </header>
  )
}
