import type { ReactNode } from 'react'

interface SectionProps {
  id: string
  /** Two-digit marker shown before the title, e.g. "01". Decorative. */
  number: string
  title: string
  children: ReactNode
  className?: string
}

export function Section({ id, number, title, children, className = '' }: SectionProps) {
  const headingId = `${id}-titulo`
  return (
    <section id={id} aria-labelledby={headingId} className={`border-t border-line py-12 sm:py-16 ${className}`}>
      <h2 id={headingId} className="flex items-baseline gap-3">
        <span aria-hidden="true" className="font-mono text-xs text-accent">
          {number} /
        </span>
        <span className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">{title}</span>
      </h2>
      <div className="mt-8">{children}</div>
    </section>
  )
}
