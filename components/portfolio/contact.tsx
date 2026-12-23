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
import { Icon } from './icon'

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
