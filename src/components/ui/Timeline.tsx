import type { ReactNode } from 'react'

/** Ordered list of dated records: period in a mono column, content beside it. */
export function Timeline({ children }: { children: ReactNode }) {
  return <ol className="divide-y divide-line border-y border-line">{children}</ol>
}

interface TimelineItemProps {
  period: string
  /** Optional line under the period, e.g. a status. */
  note?: ReactNode
  children: ReactNode
}

export function TimelineItem({ period, note, children }: TimelineItemProps) {
  return (
    <li className="grid gap-3 py-6 sm:grid-cols-[10rem_1fr] sm:gap-8 sm:py-8">
      <div className="font-mono text-xs leading-6 text-ink-subtle">
        <p className="tabular-nums">{period}</p>
        {note && <p>{note}</p>}
      </div>
      <div className="min-w-0">{children}</div>
    </li>
  )
}
