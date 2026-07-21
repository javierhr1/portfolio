'use client'

import { useEffect, useRef, useState } from 'react'
import {
  profile,
  projects,
  skills,
  experience,
  education,
  certifications,
  contacts,
} from '@/lib/portfolio-data'
import { SectionHeading } from './section-heading'

type Line = { type: 'in' | 'out'; text: string }

const PROMPT = `${profile.handle}@${profile.host}`

const asciiSmall = String.raw`  ___
 / __|__ _ __| |_ _  _
| (__/ _\` / _| ' \ || |
 \___\__,_\__|_||_\_, |
                  |__/`

const sectionIds: Record<string, string> = {
  about: 'about',
  'sobre-mi': 'about',
  skills: 'skills',
  projects: 'projects',
  proyectos: 'projects',
  experience: 'experience',
  experiencia: 'experience',
  education: 'education',
  educacion: 'education',
  contact: 'contact',
  contacto: 'contact',
  home: 'home',
  inicio: 'home',
}

export function TerminalSection() {
  const [history, setHistory] = useState<Line[]>([
    { type: 'out', text: asciiSmall },
    {
      type: 'out',
      text: 'Terminal interactiva. Escribe "help" para ver los comandos disponibles.',
    },
  ])
  const [input, setInput] = useState('')
  const [cmdHistory, setCmdHistory] = useState<string[]>([])
  const [histIndex, setHistIndex] = useState<number | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [history])

  function print(lines: string[]) {
    setHistory((h) => [
      ...h,
      ...lines.map((text) => ({ type: 'out' as const, text })),
    ])
  }

  function goto(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  function run(raw: string) {
    const cmd = raw.trim()
    setHistory((h) => [...h, { type: 'in', text: cmd }])
    if (!cmd) return

    setCmdHistory((c) => [...c, cmd])
    const [base, ...args] = cmd.split(/\s+/)

    switch (base.toLowerCase()) {
      case 'help':
        print([
          'Comandos disponibles:',
          '  help            esta ayuda',
          '  whoami          info del usuario',
          '  neofetch        resumen del sistema',
          '  projects        listar proyectos',
          '  skills          stack técnico',
          '  experience      experiencia laboral',
          '  education       formación académica',
          '  contact         redes y contacto',
          '  cv              descargar CV',
          '  goto <sección>  scroll a una sección (about, skills, projects...)',
          '  date            fecha y hora',
          '  echo <texto>    imprimir texto',
          '  clear           limpiar la terminal',
        ])
        break
      case 'whoami':
        print([
          `${profile.name} — ${profile.role}`,
          profile.tagline,
          `Idiomas: ${profile.languages.map((l) => `${l.name} (${l.level})`).join(', ')}`,
        ])
        break
      case 'neofetch':
        print([
          asciiSmall,
          `${PROMPT}`,
          '-----------------',
          `OS      : ${profile.distro}`,
          `WM      : ${profile.wm}`,
          `Shell   : ${profile.shell}`,
          `Role    : ${profile.role}`,
          `Location: ${profile.location}`,
          `Idiomas : ${profile.languages.map((l) => `${l.name} (${l.level})`).join(', ')}`,
        ])
        break
      case 'projects':
        print([
          'Proyectos:',
          ...projects.map(
            (p) => `  • ${p.name} [${p.status}] — ${p.stack.join(', ')}`,
          ),
          'Tip: usa "goto projects" para verlos en detalle.',
        ])
        break
      case 'skills':
        print([
          'Stack técnico:',
          ...skills.map(
            (g) => `  [${g.category}] ${g.items.map((i) => i.name).join(', ')}`,
          ),
        ])
        break
      case 'experience':
        print([
          'Experiencia:',
          ...experience.map(
            (j) => `  • ${j.role} @ ${j.company} (${j.period})`,
          ),
        ])
        break
      case 'education':
        print([
          'Formación:',
          ...education.map(
            (e) => `  • ${e.degree} — ${e.institution} (${e.period})`,
          ),
          '',
          'Certificaciones:',
          ...certifications.map(
            (c) => `  ${c.status === 'in-progress' ? '◐' : '●'} ${c.name}`,
          ),
        ])
        break
      case 'cv':
        print(['Descargando CV...', 'Abrir: /cv.pdf'])
        window.open('/cv.pdf', '_blank')
        break
      case 'contact':
      case 'social':
        print([
          'Contacto:',
          ...contacts.map((c) => `  ${c.command.padEnd(9)} ${c.value}`),
          '',
          '  cv        descargar CV (escribe "cv")',
        ])
        break
      case 'goto':
      case 'cd': {
        const target = (args[0] || '').toLowerCase().replace(/^~?\/?/, '')
        const id = sectionIds[target]
        if (id) {
          print([`Navegando a ${target}...`])
          goto(id)
        } else {
          print([
            `goto: sección desconocida: "${args[0] || ''}".`,
            `secciones: ${Object.keys(sectionIds).join(', ')}`,
          ])
        }
        break
      }
      case 'ls':
        print([
          'about  skills  projects  experience  education  contact  README.md',
        ])
        break
      case 'date':
        print([new Date().toString()])
        break
      case 'echo':
        print([args.join(' ')])
        break
      case 'sudo':
        print([
          `${profile.handle} no está en el archivo sudoers. Este incidente será reportado.`,
        ])
        break
      case 'clear':
        setHistory([])
        break
      default:
        print([`${base}: comando no encontrado. Escribe "help".`])
    }
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.nativeEvent.isComposing || e.keyCode === 229) return
    if (e.key === 'Enter') {
      run(input)
      setInput('')
      setHistIndex(null)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (cmdHistory.length === 0) return
      const idx =
        histIndex === null ? cmdHistory.length - 1 : Math.max(0, histIndex - 1)
      setHistIndex(idx)
      setInput(cmdHistory[idx])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (histIndex === null) return
      const idx = histIndex + 1
      if (idx >= cmdHistory.length) {
        setHistIndex(null)
        setInput('')
      } else {
        setHistIndex(idx)
        setInput(cmdHistory[idx])
      }
    }
  }

  return (
    <section
      id="terminal"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20"
    >
      <SectionHeading
        index="//"
        title="terminal"
        path="pruébame, escribe help"
      />
      <div
        className="glass overflow-hidden rounded-xl border border-border shadow-2xl shadow-black/40"
        onClick={() => inputRef.current?.focus()}
      >
        <div className="flex items-center gap-2 border-b border-border bg-secondary/40 px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-destructive/90" />
            <span className="h-3 w-3 rounded-full bg-chart-3/90" />
            <span className="h-3 w-3 rounded-full bg-primary/90" />
          </div>
          <span className="ml-2 font-mono text-xs text-muted-foreground">
            {PROMPT}: ~/portfolio — zsh
          </span>
        </div>
        <div
          ref={scrollRef}
          className="thin-scrollbar h-80 overflow-y-auto p-4 font-mono text-[13px] leading-relaxed"
        >
          {history.map((line, i) =>
            line.type === 'in' ? (
              <div key={i} className="flex gap-2">
                <span className="shrink-0 text-primary">
                  {PROMPT}
                  <span className="text-muted-foreground">:</span>
                  <span className="text-chart-2">~</span>
                  <span className="text-muted-foreground">$</span>
                </span>
                <span className="break-all text-foreground">{line.text}</span>
              </div>
            ) : (
              <pre
                key={i}
                className="whitespace-pre-wrap wrap-break-word text-muted-foreground"
              >
                {line.text}
              </pre>
            ),
          )}

          <div className="flex gap-2">
            <span className="shrink-0 text-primary">
              {PROMPT}
              <span className="text-muted-foreground">:</span>
              <span className="text-chart-2">~</span>
              <span className="text-muted-foreground">$</span>
            </span>
            <div className="relative flex-1">
              <span className="whitespace-pre-wrap break-all text-foreground">
                {input}
              </span>
              <span className="terminal-cursor" />
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                spellCheck={false}
                autoComplete="off"
                aria-label="Entrada de terminal"
                className="absolute inset-0 w-full cursor-default bg-transparent text-transparent caret-transparent outline-none"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
