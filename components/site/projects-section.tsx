'use client'

import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Images,
  Plus,
  X,
} from 'lucide-react'
import { projects, type Project } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'
import { SectionHeading } from './section-heading'
import { WindowCard } from './window-card'

function formatCategoryBadge(category: string) {
  if (category === 'Experiencia profesional') {
    return 'work / experiencia profesional'
  }
  if (category === 'Proyecto personal') {
    return 'personal / proyecto personal'
  }
  return category
}

function formatSlideIndex(index: number) {
  return String(index + 1).padStart(2, '0')
}

// Muestra las fichas de proyectos y abre sus casos con la imagen correspondiente.
export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const openerRef = useRef<HTMLButtonElement | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    if (!selectedProject) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const totalImages = selectedProject.images?.length ?? 0

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setSelectedProject(null)
      } else if (event.key === 'ArrowRight' && totalImages > 1) {
        event.preventDefault()
        setActiveImageIndex((current) => (current + 1) % totalImages)
      } else if (event.key === 'ArrowLeft' && totalImages > 1) {
        event.preventDefault()
        setActiveImageIndex(
          (current) => (current - 1 + totalImages) % totalImages,
        )
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      openerRef.current?.focus()
    }
  }, [selectedProject])

  function openModal(
    project: Project,
    opener: HTMLButtonElement,
    initialImageIndex = 0,
  ) {
    openerRef.current = opener
    setActiveImageIndex(initialImageIndex)
    setSelectedProject(project)
  }

  function closeModal() {
    setSelectedProject(null)
  }

  const activeImages = selectedProject?.images ?? []
  const activeImage = activeImages[activeImageIndex] ?? null

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20"
    >
      <SectionHeading index="01." title="proyectos" path="~/dev/projects" />
      <p className="mb-8 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Portales corporativos, interfaces de producto y APIs. Explora las
        capturas, el reto técnico y las decisiones detrás de cada proyecto.
      </p>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => {
          const coverImage = project.images?.[0]
          const imageCount = project.images?.length ?? 0
          const hasDiagram = coverImage?.kind === 'diagram'

          return (
            <article
              id={`project-${project.id}`}
              key={project.id}
              className="flex scroll-mt-24"
            >
              <WindowCard
                title={`${project.id} — README.md`}
                command="cat README.md"
                className="flex h-full w-full flex-col transition-colors hover:border-primary/50"
                bodyClassName="flex flex-1 flex-col"
              >
                {coverImage ? (
                  <button
                    type="button"
                    onClick={(event) => openModal(project, event.currentTarget)}
                    aria-label={`Ver ${hasDiagram ? 'diagrama' : 'capturas'} de ${project.name}`}
                    aria-haspopup="dialog"
                    className="group relative mb-5 block aspect-[16/10] w-full overflow-hidden rounded-lg border border-border/80 bg-background/70 text-left"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={coverImage.src}
                      alt={coverImage.alt}
                      className={cn(
                        'h-full w-full',
                        hasDiagram
                          ? 'object-contain motion-safe:transition-[filter] motion-safe:duration-300 group-hover:brightness-110 group-focus-visible:brightness-110'
                          : 'object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]',
                      )}
                    />
                    {!hasDiagram && (
                      <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-md border border-border bg-background/85 px-2 py-1 font-mono text-[11px] text-foreground backdrop-blur-sm">
                        <Images
                          size={13}
                          aria-hidden="true"
                          className="text-primary"
                        />
                        {imageCount} {imageCount === 1 ? 'captura' : 'capturas'}
                      </span>
                    )}
                  </button>
                ) : (
                  <div className="relative mb-5 flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-lg border border-border/80 bg-background/55 p-3.5">
                    <div className="min-w-0">
                      <p className="truncate font-mono text-[11px] text-muted-foreground">
                        {project.terminalPreview?.path ??
                          `~/${project.id}/spec.log`}
                      </p>
                      <ul className="mt-2.5 space-y-1.5 font-mono text-xs leading-snug text-muted-foreground">
                        {(project.terminalPreview?.lines ?? []).map((line) => {
                          const [prefix, ...rest] = line.split('→')
                          return (
                            <li key={line} className="truncate">
                              {rest.length > 0 ? (
                                <>
                                  <span className="text-primary/80">
                                    {prefix.trim()}
                                  </span>
                                  <span className="mx-1.5 text-muted-foreground/60">
                                    →
                                  </span>
                                  <span>{rest.join('→').trim()}</span>
                                </>
                              ) : (
                                line
                              )}
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                    <span className="self-end rounded-md border border-border/60 px-2 py-0.5 font-mono text-[11px] text-muted-foreground/80">
                      sin capturas aún
                    </span>
                  </div>
                )}

                <span className="w-fit self-start rounded-md border border-primary/25 bg-primary/10 px-2 py-1 text-[10px] text-primary">
                  {formatCategoryBadge(project.category)}
                </span>

                <h3 className="mt-3.5 font-mono text-lg font-bold leading-snug text-foreground">
                  {project.name}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>

                <p className="my-4 flex items-start gap-2 font-mono text-xs leading-relaxed text-primary">
                  <Check
                    size={15}
                    className="mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{project.outcome}</span>
                </p>

                <ul
                  className="mb-5 flex flex-wrap content-start gap-1.5"
                  aria-label={`Tecnologías de ${project.name}`}
                >
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md bg-secondary px-2 py-1 font-mono text-xs text-foreground"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="mt-auto flex min-h-11 w-full items-center justify-between gap-3 border-t border-border/60 pt-4 text-left font-mono text-xs text-primary transition-colors hover:text-foreground"
                  onClick={(event) => openModal(project, event.currentTarget)}
                  aria-haspopup="dialog"
                >
                  <span>
                    <span aria-hidden="true">&gt; </span>
                    {hasDiagram && 'ver diagrama y caso'}
                    {!hasDiagram &&
                      (imageCount > 0
                        ? 'ver capturas y caso'
                        : 'ver caso de proyecto')}
                  </span>
                  {imageCount > 0 ? (
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="shrink-0"
                    />
                  ) : (
                    <Plus size={16} aria-hidden="true" className="shrink-0" />
                  )}
                </button>
              </WindowCard>
            </article>
          )
        })}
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
            className={cn(
              'thin-scrollbar max-h-[min(860px,calc(100svh-2rem))] w-full overflow-y-auto',
              activeImages.length > 0 ? 'max-w-3xl' : 'max-w-2xl',
            )}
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

              <div className="flex flex-wrap items-center gap-2 pr-12">
                <span className="w-fit rounded-md border border-primary/25 bg-primary/10 px-2 py-1 text-[10px] text-primary">
                  {formatCategoryBadge(selectedProject.category)}
                </span>
                {selectedProject.role && (
                  <span className="w-fit rounded-md border border-border bg-secondary/70 px-2 py-1 text-[10px] text-muted-foreground">
                    {selectedProject.role}
                  </span>
                )}
              </div>

              <h3
                id="project-modal-title"
                className="mt-4 pr-12 text-xl font-bold leading-snug text-foreground"
              >
                {selectedProject.name}
              </h3>

              <p
                id="project-modal-description"
                className="mt-2.5 text-sm leading-relaxed text-muted-foreground"
              >
                {selectedProject.description}
              </p>

              {activeImage && (
                <div className="mt-6">
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-border bg-[#141413]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={activeImage.src}
                      alt={activeImage.alt}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="font-mono text-xs leading-relaxed text-muted-foreground">
                      {activeImage.caption}
                    </p>
                    <div
                      className={cn(
                        'shrink-0 items-center gap-2 self-end sm:self-auto',
                        activeImages.length > 1 ? 'flex' : 'hidden',
                      )}
                    >
                      <button
                        type="button"
                        aria-label="Captura anterior"
                        onClick={() =>
                          setActiveImageIndex(
                            (current) =>
                              (current - 1 + activeImages.length) %
                              activeImages.length,
                          )
                        }
                        className="grid min-h-9 min-w-9 place-items-center rounded-md border border-border bg-secondary/60 text-foreground transition-colors hover:border-primary/60 hover:text-primary"
                      >
                        <ChevronLeft size={16} aria-hidden="true" />
                      </button>
                      <span className="w-14 text-center font-mono text-xs tabular-nums text-muted-foreground">
                        {formatSlideIndex(activeImageIndex)} /{' '}
                        {formatSlideIndex(activeImages.length - 1)}
                      </span>
                      <button
                        type="button"
                        aria-label="Siguiente captura"
                        onClick={() =>
                          setActiveImageIndex(
                            (current) => (current + 1) % activeImages.length,
                          )
                        }
                        className="grid min-h-9 min-w-9 place-items-center rounded-md border border-border bg-secondary/60 text-foreground transition-colors hover:border-primary/60 hover:text-primary"
                      >
                        <ChevronRight size={16} aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div
                    className={cn(
                      'mt-3 grid-cols-2 gap-2 sm:grid-cols-4',
                      activeImages.length > 1 ? 'grid' : 'hidden',
                    )}
                    role="group"
                    aria-label={`Galería de capturas de ${selectedProject.name}`}
                  >
                    {activeImages.map((image, index) => {
                      const isActive = index === activeImageIndex
                      return (
                        <button
                          key={image.src}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => setActiveImageIndex(index)}
                          className={cn(
                            'group/thumb rounded-lg border p-1.5 text-left transition-colors',
                            isActive
                              ? 'border-primary bg-primary/10 text-foreground'
                              : 'border-border/80 bg-secondary/40 text-muted-foreground hover:border-primary/50 hover:text-foreground',
                          )}
                        >
                          <div className="aspect-[16/10] w-full overflow-hidden rounded bg-[#141413]">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={image.src}
                              alt=""
                              aria-hidden="true"
                              className="h-full w-full object-cover object-top"
                            />
                          </div>
                          <span className="mt-1.5 block truncate font-mono text-[11px]">
                            {image.label}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              <div className="mt-7 space-y-6 text-sm leading-relaxed text-muted-foreground">
                {selectedProject.highlights &&
                  selectedProject.highlights.length > 0 && (
                    <div>
                      <h4 className="mb-2 font-mono text-xs text-chart-3">
                        # detalles clave
                      </h4>
                      <ul className="list-disc space-y-2 pl-5 text-foreground/90 marker:text-primary">
                        {selectedProject.highlights.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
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
