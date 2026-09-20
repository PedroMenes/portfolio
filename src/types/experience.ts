import type { Localized, LocalizedList, Period } from './common'

export interface Experience {
  readonly id: string
  readonly organization: string
  readonly role: Localized
  readonly location: string
  readonly period: Period
  /** Bullet points. Keep to what was actually shipped. */
  readonly highlights: LocalizedList
  readonly stack: readonly string[]
  readonly link: string | null
}
