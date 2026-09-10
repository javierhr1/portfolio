'use client'

import { useEffect, useState } from 'react'
import { profile } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'

const sections = [
  { id: 'home', label: 'inicio' },
  { id: 'projects', label: 'proyectos' },
  { id: 'experience', label: 'experiencia' },
  { id: 'about', label: 'sobre-mi' },
  { id: 'skills', label: 'skills' },
  { id: 'education', label: 'educación' },
  { id: 'terminal', label: 'terminal' },
  { id: 'contact', label: 'contacto' },
]

export function TopBar() {
  const [now, setNow] = useState<Date | null>(null)
  const [active, setActive] = useState('home')

  useEffect(() => {
    setNow(new Date())
    const t = setInterval(() => setNow(new Date()), 60000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const time = now
    ? now.toLocaleTimeString('es-PA', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'America/Panama',
      })
    : '--:--'

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-2 py-2 md:px-4 md:py-3">
      <nav
        aria-label="Navegación principal"
        className="glass-strong mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border border-border px-3 py-1.5 shadow-lg shadow-black/30 md:px-4 md:py-2"
      >
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-primary font-mono text-sm font-bold text-primary-foreground">
            {'>'}
          </span>
          <span className="hidden whitespace-nowrap font-mono text-sm text-muted-foreground xl:inline">
            {profile.handle}@{profile.host}
          </span>
        </div>

        <ul className="no-scrollbar flex items-center gap-1 overflow-x-auto">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={active === s.id ? 'location' : undefined}
                className={cn(
                  'block whitespace-nowrap rounded-full px-3 py-2.5 font-mono text-xs transition-colors',
                  active === s.id
                    ? 'bg-primary/15 text-primary'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 font-mono text-xs text-muted-foreground md:flex">
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            {'wlan0'}
          </span>
          <span className="tabular-nums text-foreground">{time}</span>
        </div>
      </nav>
    </header>
  )
}
