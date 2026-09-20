import type { Localized, LocalizedList } from './common'

export interface Language {
  readonly name: Localized
  readonly level: Localized
}

export interface Profile {
  readonly name: string
  /** How people actually call me; used in the hero and footer. */
  readonly displayName: string
  readonly handle: string
  readonly headline: Localized
  readonly location: string
  readonly email: string
  /** Canonical site URL (no trailing slash). Used by SEO tags and the résumé footer. */
  readonly siteUrl: string
  readonly links: {
    readonly github: string
    readonly linkedin: string | null
    /** This site's own repository, or null while private. */
    readonly source: string | null
  }
  /** Short 'what I do', e.g. 'dados · front-end'. Shown in the hero record. */
  readonly focus: Localized
  /** Current availability line, or null to hide it. */
  readonly availability: Localized | null
  /** Hero paragraph: 1–2 sentences. */
  readonly intro: Localized
  /** About section: paragraphs. */
  readonly about: LocalizedList
  readonly languages: readonly Language[]
  /** Formspree form id for the contact section (Phase 6). */
  readonly formspreeId: string | null
}
