import type { Period } from '@/types'

/** '2025-08 – 2025-12', or '2026-09 – hoje' when ongoing. */
export function formatPeriod(period: Period, presentLabel: string): string {
  if (period.end === null) return `${period.start} – ${presentLabel}`
  if (period.end === period.start) return period.start
  return `${period.start} – ${period.end}`
}
