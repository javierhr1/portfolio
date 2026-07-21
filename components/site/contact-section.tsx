import { contacts, profile } from '@/lib/portfolio-data'
import { SectionHeading } from './section-heading'
import { WindowCard } from './window-card'

export function ContactSection() {
  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20">
      <SectionHeading index="07." title="contacto" path="~/.ssh/connect" />
      <WindowCard
        title={`ssh ${profile.handle}@${profile.host}`}
        command="./connect.sh"
      >
        <p className="mb-6 text-pretty leading-relaxed text-muted-foreground">
          {
            '¿Tienes un proyecto en mente o solo quieres saludar? Estos son mis canales:'
          }
        </p>
        <ul className="grid gap-3 sm:grid-cols-2">
          <li>
            <a
              href="/cv.pdf"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 rounded-lg border border-border bg-secondary/40 px-4 py-3 transition-colors hover:border-primary/50 hover:bg-secondary"
            >
              <span className="font-mono text-sm text-primary">
                {'cv'.padEnd(9)}
              </span>
              <span className="min-w-0 flex-1 truncate text-sm text-muted-foreground group-hover:text-foreground">
                descargar CV
              </span>
              <span className="text-muted-foreground transition-transform group-hover:translate-x-0.5">
                {'→'}
              </span>
            </a>
          </li>
          {contacts.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3 rounded-lg border border-border bg-secondary/40 px-4 py-3 transition-colors hover:border-primary/50 hover:bg-secondary"
              >
                <span className="font-mono text-sm text-primary">
                  {`${c.command}`.padEnd(9)}
                </span>
                <span className="min-w-0 flex-1 truncate text-sm text-muted-foreground group-hover:text-foreground">
                  {c.value}
                </span>
                <span className="text-muted-foreground transition-transform group-hover:translate-x-0.5">
                  {'→'}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </WindowCard>
      <p className="mt-10 text-center font-mono text-xs text-muted-foreground">
        {`© ${new Date().getFullYear()} ${profile.name} · construido con Next.js`}
      </p>
    </section>
  )
}
