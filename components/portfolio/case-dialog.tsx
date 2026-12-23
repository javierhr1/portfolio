'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { ui, type Lang } from '@/lib/i18n'
import type { Project } from '@/lib/portfolio-data'
import { Diagram } from './project-media'

type Props = { project?: Project; lang: Lang; onClose(): void }

function Gallery({ project, lang }: { project: Project; lang: Lang }) {
  const t = ui[lang]
  const [slide, setSlide] = useState(0)
  const count = project.images.length
  const image = project.images[slide]
  const move = (by: number) => setSlide((slide + by + count) % count)

  return (
    <figure className="case-figure">
      {project.diagram ? (
        <Diagram id={project.diagram} lang={lang} />
      ) : (
        image.src && (
          <Image
            key={image.src}
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(min-width: 1000px) 912px, 92vw"
            quality={85}
          />
        )
      )}
      <figcaption className="case-caption-bar">
        <span>{image.caption}</span>
        {count > 1 && (
          <span className="case-gallery-controls">
            <button
              type="button"
              className="ctrl-btn"
              aria-label={t.prev}
              onClick={() => move(-1)}
            >
              ←
            </button>
            <span className="mono" role="status">
              {slide + 1} / {count} · {image.label}
            </span>
            <button
              type="button"
              className="ctrl-btn"
              aria-label={t.next}
              onClick={() => move(1)}
            >
              →
            </button>
          </span>
        )}
      </figcaption>
    </figure>
  )
}

export function CaseDialog({ project, lang, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const pressedOutside = useRef(false)
  const t = ui[lang]

  useEffect(() => {
    const dialog = ref.current
    if (!project || !dialog || dialog.open) return
    dialog.showModal()
    dialog.scrollTop = 0
    closeRef.current?.focus()
  }, [project])

  // Respaldo de `closedby="any"` (Safari): cerrar al pulsar fuera.
  const isOutside = (event: PointerEvent<HTMLDialogElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    return (
      event.clientX < box.left ||
      event.clientX > box.right ||
      event.clientY < box.top ||
      event.clientY > box.bottom
    )
  }

  return (
    <dialog
      ref={ref}
      className="case-dialog"
      aria-labelledby="case-title"
      {...{ closedby: 'any' }}
      onClose={onClose}
      onPointerDown={(event) => {
        pressedOutside.current = isOutside(event)
      }}
      onPointerUp={(event) => {
        if ('closedBy' in HTMLDialogElement.prototype) return
        if (pressedOutside.current && isOutside(event))
          event.currentTarget.close()
      }}
    >
      {project && (
        <div className="case-shell">
          <div className="case-top">
            <div>
              <p className="eyebrow mono">
                {project.category}
                {project.inProgress && ` · ${t.inProgress}`}
              </p>
              <h2 id="case-title" className="case-title">
                {project.name}
              </h2>
            </div>
            <button
              ref={closeRef}
              type="button"
              className="ctrl-btn"
              aria-label={t.close}
              onClick={() => ref.current?.close()}
            >
              ×
            </button>
          </div>
          <p className="case-desc">{project.description}</p>
          <Gallery key={project.id} project={project} lang={lang} />
          <div className="case-grid">
            {[
              [t.challenge, project.challenge],
              [t.solution, project.solution],
              [project.inProgress ? t.resultSoFar : t.result, project.result],
            ].map(([title, text]) => (
              <div key={title}>
                <h3 className="mono">{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <ul className="project-stack" aria-label={t.stack}>
            {project.stack.map((item) => (
              <li key={item} className="mono">
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </dialog>
  )
}
