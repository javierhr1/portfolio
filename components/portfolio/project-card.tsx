import { ui, type Lang } from '@/lib/i18n'
import type { Project } from '@/lib/portfolio-data'
import { Icon } from './icon'
import { Cover } from './project-media'
import { useReveal } from './use-reveal'

type Props = {
  project: Project
  index: number
  lang: Lang
  onOpen(id: string): void
}

export function ProjectCard({ project, index, lang, onOpen }: Props) {
  const t = ui[lang]
  const mediaRef = useReveal<HTMLElement>()
  const titleId = `project-${project.id}`
  const openCase = (
    <button
      type="button"
      className="text-action"
      aria-describedby={titleId}
      onClick={() => onOpen(project.id)}
    >
      {t.openCase} <span aria-hidden="true">→</span>
    </button>
  )

  return (
    <article className="project-card" aria-labelledby={titleId}>
      <header className="project-head">
        <p className="project-meta mono">
          <span className="project-idx">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span>{project.category}</span>
          {project.inProgress && (
            <span className="project-status">{t.inProgress}</span>
          )}
        </p>
        <h3 id={titleId} className="project-name">
          {project.name}
        </h3>
      </header>
      {/* El clic en la imagen es un atajo; el acceso por teclado es el botón. */}
      <figure
        ref={mediaRef}
        className="project-media"
        onClick={(event) => {
          event.currentTarget.parentElement?.querySelector('button')?.focus()
          onOpen(project.id)
        }}
      >
        <Cover project={project} lang={lang} />
        <svg className="edge-lights" aria-hidden="true">
          <rect width="100%" height="100%" pathLength="100" />
        </svg>
      </figure>
      <div className="project-copy">
        <p className="project-desc">{project.description}</p>
        <p className="project-outcome">{project.outcome}</p>
        <ul className="project-stack" aria-label={t.stack}>
          {project.stack.map((item) => (
            <li key={item} className="mono">
              {item}
            </li>
          ))}
        </ul>
        {project.demoUrl ? (
          <div className="project-actions">
            {openCase}
            <a
              className="text-action"
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.visitSiteLabel.replace('{name}', project.name)}
            >
              {t.visitSite} <Icon name="out" size={14} />
            </a>
          </div>
        ) : (
          openCase
        )}
      </div>
    </article>
  )
}
