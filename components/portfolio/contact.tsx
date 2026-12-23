'use client'

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FocusEvent,
  type PointerEvent,
} from 'react'
import { createArc } from '@/components/horizon/engine/arc'
import { content, ui, type Lang } from '@/lib/i18n'
import { PanamaClock } from './hero'

// Trazados de Bootstrap Icons (MIT): public/licenses/bootstrap-icons.txt
const ICONS = {
  mail: 'M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1zm13 2.383-4.708 2.825L15 11.105zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741M1 11.105l4.708-2.897L1 5.383z',
  file: 'M5.5 7a.5.5 0 0 0 0 1h5a.5.5 0 0 0 0-1zM5 9.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1h-5a.5.5 0 0 1-.5-.5m0 2a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 0 1h-2a.5.5 0 0 1-.5-.5M9.5 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V4.5zm0 1v2A1.5 1.5 0 0 0 11 4.5h2V14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1z',
  out: 'M14 2.5a.5.5 0 0 0-.5-.5h-6a.5.5 0 0 0 0 1h4.793L2.146 13.146a.5.5 0 0 0 .708.708L13 3.707V8.5a.5.5 0 0 0 1 0z',
  copy: 'M4 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1zM2 5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-1h1v1a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1v1z',
  check:
    'M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425z',
  download:
    'M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L5.354 8.146a.5.5 0 1 0-.708.708z',
  github:
    'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8',
  linkedin:
    'M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z',
}

function Icon({
  name,
  size = 18,
}: {
  name: keyof typeof ICONS
  size?: number
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
    >
      <path fillRule="evenodd" d={ICONS[name]} />
    </svg>
  )
}

const subscribe = () => () => {}

export function Contact({ lang }: { lang: Lang }) {
  const t = ui[lang]
  const { contacts, profile } = content[lang]
  const href = (label: string) =>
    contacts.find((contact) => contact.label === label)!.href
  const mail = href('Email')
  const email = mail.replace('mailto:', '')

  // El botón de copiar solo existe con JavaScript.
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mailRef = useRef<HTMLSpanElement>(null)
  const arcRef = useRef<ReturnType<typeof createArc> | null>(null)
  const timer = useRef<number>(undefined)
  const lit = useRef({ pointer: false, focus: false })

  useEffect(() => {
    const arc = createArc(canvasRef.current!)
    arcRef.current = arc
    return () => {
      arc.destroy()
      clearTimeout(timer.current)
    }
  }, [])

  const light = (source: 'pointer' | 'focus', on: boolean) => {
    lit.current[source] = on
    arcRef.current?.setActive(lit.current.pointer || lit.current.focus)
  }
  // En la fila entera: el foco burbujea desde el enlace o el botón.
  const lights = {
    onPointerEnter: (event: PointerEvent) => {
      if (event.pointerType === 'mouse') light('pointer', true)
    },
    onPointerLeave: () => light('pointer', false),
    onFocus: (event: FocusEvent) =>
      light('focus', event.target.matches(':focus-visible')),
    onBlur: () => light('focus', false),
  }

  const copy = async () => {
    clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(email)
      setStatus('copied')
      arcRef.current?.flash()
    } catch {
      setStatus('failed')
      getSelection()?.selectAllChildren(mailRef.current!)
    }
    timer.current = window.setTimeout(() => setStatus('idle'), 2200)
  }

  const profileRow = (label: string, icon: 'github' | 'linkedin') => (
    <li className="contact-row" {...lights}>
      <a
        className="contact-link"
        href={href(label)}
        target="_blank"
        rel="noopener"
      >
        <Icon name={icon} size={20} />
        <span className="contact-name">{label}</span>
        <span className="contact-value">
          {href(label).split('/').filter(Boolean).pop()}
        </span>
        <span className="contact-act">
          <Icon name="out" />
        </span>
      </a>
    </li>
  )

  return (
    <footer id="contacto" className="contact">
      <canvas ref={canvasRef} className="contact-arc" aria-hidden="true" />
      <div className="contact-body">
        <div className="contact-columns">
          <div>
            <h2 className="contact-title">{t.contactTitle}</h2>
            <p className="contact-support">{t.contactSupport}</p>
          </div>
          <div className="contact-channels">
            <ul className="contact-list">
              <li className="contact-row" {...lights}>
                <a className="contact-link" href={mail}>
                  <Icon name="mail" size={20} />
                  <span className="contact-name">{t.contactMail}</span>
                  {/* Las dos variantes ocupan la misma celda: nada se mueve. */}
                  <span className="contact-value contact-swap">
                    <span
                      ref={mailRef}
                      data-off={status === 'copied' || undefined}
                    >
                      {email}
                    </span>
                    <span data-off={status !== 'copied' || undefined}>
                      {t.copied}
                    </span>
                  </span>
                </a>
                {hydrated && (
                  <button
                    type="button"
                    className="contact-act contact-copy"
                    aria-label={t.copyEmail}
                    onClick={copy}
                  >
                    <Icon name={status === 'copied' ? 'check' : 'copy'} />
                  </button>
                )}
              </li>
              {profileRow('GitHub', 'github')}
              {profileRow('LinkedIn', 'linkedin')}
              <li className="contact-row" {...lights}>
                <a className="contact-link" href="/cv.pdf" download>
                  <Icon name="file" size={20} />
                  <span className="contact-name">CV</span>
                  <span className="contact-value">{t.downloadCv}</span>
                  <span className="contact-act">
                    <Icon name="download" />
                  </span>
                </a>
              </li>
            </ul>
            {/* El éxito ya se ve en la fila: aquí solo lo oye el lector de pantalla. */}
            <p className="contact-status mono" role="status">
              {status === 'copied' && (
                <span className="contact-sr">{t.copied}</span>
              )}
              {status === 'failed' && t.copyFailed}
            </p>
          </div>
        </div>
        <div className="footer-meta mono">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span>
            {t.country} · <PanamaClock />
          </span>
          <a href="/licenses/ink-bleed.txt" target="_blank" rel="noopener">
            {t.credits}
          </a>
        </div>
      </div>
    </footer>
  )
}
