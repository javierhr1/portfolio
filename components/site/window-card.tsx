import type { ReactNode } from 'react'
import { profile } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'

export function WindowCard({
  title,
  command,
  children,
  className,
  bodyClassName,
}: {
  title: string
  command?: string
  children: ReactNode
  className?: string
  bodyClassName?: string
}) {
  return (
    <div
      className={cn(
        'glass overflow-hidden rounded-xl border border-border shadow-2xl shadow-black/40',
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-border bg-secondary/40 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-destructive/90" />
          <span className="h-3 w-3 rounded-full bg-chart-3/90" />
          <span className="h-3 w-3 rounded-full bg-primary/90" />
        </div>
        <span className="ml-2 truncate font-mono text-xs text-muted-foreground">
          {title}
        </span>
      </div>
      <div className={cn('p-5 font-mono text-sm md:p-6', bodyClassName)}>
        {command && (
          <p className="mb-4 flex flex-wrap items-center gap-2 text-xs md:text-sm">
            <span className="text-primary">
              {profile.handle}@{profile.host}
            </span>
            <span className="text-muted-foreground">:</span>
            <span className="text-chart-2">~</span>
            <span className="text-muted-foreground">$</span>
            <span className="text-foreground">{command}</span>
          </p>
        )}
        {children}
      </div>
    </div>
  )
}
