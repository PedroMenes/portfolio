import type { ReactNode } from 'react'

interface ChipProps {
  children: ReactNode
  /** Amber outline — for the thing being emphasised, use sparingly. */
  accent?: boolean
}

/** Terminal-style tag: [python]. Brackets are decorative and hidden from AT. */
export function Chip({ children, accent = false }: ChipProps) {
  const tone = accent
    ? 'border-accent bg-accent-soft text-accent'
    : 'border-line bg-surface text-ink-muted'
  return (
    <span className={`inline-flex items-center border px-1.5 py-0.5 font-mono text-xs leading-tight ${tone}`}>
      <span aria-hidden="true">[</span>
      {children}
      <span aria-hidden="true">]</span>
    </span>
  )
}
