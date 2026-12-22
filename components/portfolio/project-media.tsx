import Image from 'next/image'
import {
  reserveCoreSvg,
  skyRecoverSvg,
} from '@/components/horizon/engine/diagrams'
import type { Lang } from '@/lib/i18n'
import type { Project } from '@/lib/portfolio-data'

const diagrams = { reservecore: reserveCoreSvg, skyrecover: skyRecoverSvg }

export function Diagram({
  id,
  lang,
}: {
  id: keyof typeof diagrams
  lang: Lang
}) {
  return (
    <div
      className="diagram"
      // SVG generado por el propio repo a partir de textos fijos.
      dangerouslySetInnerHTML={{ __html: diagrams[id](lang) }}
    />
  )
}

export function Cover({ project, lang }: { project: Project; lang: Lang }) {
  if (project.diagram) return <Diagram id={project.diagram} lang={lang} />
  if (!project.cover) return null
  const shared = {
    fill: true,
    sizes: '(min-width: 1320px) 700px, (min-width: 1024px) 54vw, 94vw',
    quality: 85,
  }
  // Con `loading="lazy"`, la portada oculta por el tema no se descarga.
  return (
    <>
      <Image
        {...shared}
        src={project.cover}
        alt={project.images[0]?.alt ?? project.name}
        className={project.coverLight ? 'cover-dark' : undefined}
      />
      {project.coverLight && (
        <Image
          {...shared}
          src={project.coverLight}
          alt={project.images[1]?.alt ?? project.name}
          className="cover-light"
        />
      )}
    </>
  )
}
