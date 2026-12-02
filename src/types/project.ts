import type { Image, Localized, Period } from './common'

export type ProjectCategory = 'data' | 'ai' | 'web' | 'mobile'
export type ProjectStatus = 'active' | 'completed' | 'wip'

export interface Project {
  /** Stable slug, used as anchor id and referenced by skills[].usedIn. */
  readonly id: string
  readonly title: string
  /** One line under the title. */
  readonly tagline: Localized
  readonly category: ProjectCategory
  readonly status: ProjectStatus
  readonly period: Period
  /** Set when it was a team effort: what *I* did. */
  readonly role: Localized | null
  readonly problem: Localized
  readonly approach: Localized
  readonly stack: readonly string[]
  /** Concrete result or learning. Never a vanity metric. */
  readonly outcome: Localized
  readonly links: {
    readonly repo: string | null
    readonly demo: string | null
  }
  /**
   * Set when this project is the same work an Experience entry describes.
   * The résumé then skips it, so one job is not told twice; the site still
   * shows both (different framing, no page budget).
   */
  readonly experienceId: string | null
  /** Caveat shown next to the links, e.g. free hosting that sleeps. */
  readonly demoNote: Localized | null
  /** Client/NDA code: shown as private instead of 'not published yet'. */
  readonly privateCode: boolean
  readonly featured: boolean
  readonly image: Image | null
}
