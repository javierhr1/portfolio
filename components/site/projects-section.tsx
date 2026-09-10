'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, Plus, X } from 'lucide-react'
import { projects, type Project } from '@/lib/portfolio-data'
import { SectionHeading } from './section-heading'
import { WindowCard } from './window-card'

const gridClasses = {
  1: 'lg:w-[calc((100%-3rem)/3)]',
  2: 'lg:w-[calc(66.666667%-0.5rem)] lg:grid-cols-2',
  default: 'lg:grid-cols-3',
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const openerRef = useRef<HTMLButtonElement | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    if (!selectedProject) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') closeModal()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      openerRef.current?.focus()
    }
  }, [selectedProject])

  function openModal(project: Project, opener: HTMLButtonElement) {
    openerRef.current = opener
    setSelectedProject(project)
  }

  function closeModal() {
    setSelectedProject(null)
  }

  const gridClassName =
    projects.length === 1
      ? gridClasses[1]
      : projects.length === 2
        ? gridClasses[2]
        : gridClasses.default

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20"
    >
      <SectionHeading index="01." title="proyectos" path="~/dev/projects" />
      <p className="mb-8 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Portales corporativos, plataformas de publicación y APIs. Explora el
        problema, mi aporte y las decisiones detrás de cada proyecto.
      </p>
      <div className={`mx-auto grid items-stretch gap-6 ${gridClassName}`}>
        {projects.map((project) => (
          <article
            id={`project-${project.id}`}
            key={project.id}
            className="flex scroll-mt-24"
          >
            <WindowCard
              title={`${project.id} — README.md`}
              command="cat README.md"
              className="h-full w-full transition-colors hover:border-primary/50 lg:min-h-140"
              bodyClassName="flex h-full flex-col py-7 md:py-8"
            >
              <span className="inline-block rounded-md border border-primary/25 bg-primary/10 px-2 py-1 text-[10px] text-primary">
                {project.category === 'Experiencia profesional'
                  ? 'work / experiencia profesional'
                  : 'personal / proyecto personal'}
              </span>
              <h3 className="mt-4 min-h-14 text-lg font-semibold leading-snug text-foreground">
                {project.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>
              <p className="my-5 flex items-start gap-2 text-xs leading-relaxed text-primary">
                <Check
                  size={15}
                  className="mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                {project.outcome}
              </p>
              <ul
                className="mb-5 flex flex-wrap content-start gap-1.5"
                aria-label={`Tecnologías de ${project.name}`}
              >
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md bg-secondary px-2 py-1 text-[10px] text-foreground"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="mt-auto flex min-h-14 items-center justify-between gap-3 border-t border-border pt-3 text-left text-xs text-primary hover:text-foreground"
                onClick={(event) => openModal(project, event.currentTarget)}
                aria-haspopup="dialog"
              >
                <span>
                  <span aria-hidden="true">&gt; </span>ver caso de proyecto
                </span>
                <Plus size={16} aria-hidden="true" className="shrink-0" />
              </button>
            </WindowCard>
          </article>
        ))}
      </div>

      {selectedProject && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeModal()
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            aria-describedby="project-modal-description"
            className="max-h-[min(720px,calc(100svh-2rem))] w-full max-w-2xl overflow-y-auto"
          >
            <WindowCard
              title={`${selectedProject.id} — CASE-STUDY.md`}
              command="cat CASE-STUDY.md"
              bodyClassName="relative"
            >
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Cerrar caso de proyecto"
                onClick={closeModal}
                className="absolute right-5 top-5 grid h-8 w-8 place-items-center rounded-md border border-border bg-secondary/60 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                <X size={16} aria-hidden="true" />
              </button>
              <span className="inline-block rounded-md border border-primary/25 bg-primary/10 px-2 py-1 text-[10px] text-primary">
                {selectedProject.category}
              </span>
              <h3
                id="project-modal-title"
                className="mt-4 pr-12 text-xl font-semibold leading-snug text-foreground"
              >
                {selectedProject.name}
              </h3>
              <p
                id="project-modal-description"
                className="mt-3 text-sm leading-relaxed text-muted-foreground"
              >
                {selectedProject.description}
              </p>
              <div className="mt-7 space-y-6 text-sm leading-relaxed text-muted-foreground">
                <div>
                  <h4 className="mb-2 font-mono text-xs text-chart-3">
                    # el reto
                  </h4>
                  <p>{selectedProject.challenge}</p>
                </div>
                <div>
                  <h4 className="mb-2 font-mono text-xs text-chart-3">
                    # mi aporte
                  </h4>
                  <ul className="list-disc space-y-2 pl-5 marker:text-primary">
                    {selectedProject.contributions.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="mb-2 font-mono text-xs text-chart-3">
                    # contexto
                  </h4>
                  <p>{selectedProject.context}</p>
                </div>
              </div>
            </WindowCard>
          </div>
        </div>
      )}
    </section>
  )
}
