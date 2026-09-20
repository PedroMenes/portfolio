/** Locales supported by the site. 'pt-BR' is the default. */
export type Locale = 'pt-BR' | 'en'

/** A piece of content written in every supported locale. */
export type Localized = Readonly<Record<Locale, string>>

/** A list of content strings (e.g. bullet points) per locale. */
export type LocalizedList = Readonly<Record<Locale, readonly string[]>>

type Month = '01' | '02' | '03' | '04' | '05' | '06' | '07' | '08' | '09' | '10' | '11' | '12'

/** ISO-style year-month, e.g. '2025-08'. Sortable as a string. */
export type YearMonth = `${number}-${Month}`

/** `end: null` means ongoing. */
export interface Period {
  readonly start: YearMonth
  readonly end: YearMonth | null
}

export interface Image {
  /** Path under /public or an imported asset URL. WebP expected. */
  readonly src: string
  readonly alt: Localized
  /** Intrinsic dimensions — required so the browser reserves space (no CLS). */
  readonly width: number
  readonly height: number
}
