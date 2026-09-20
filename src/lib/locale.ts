import type { Locale } from '@/types'

export const LOCALES = ['pt-BR', 'en'] as const satisfies readonly Locale[]
export const DEFAULT_LOCALE: Locale = 'pt-BR'

/** Query-string parameter that carries the language, so links are shareable. */
export const LANG_PARAM = 'lang'

/** Native names, shown in the switcher — never translated. */
export const LOCALE_LABELS: Readonly<Record<Locale, { short: string; name: string }>> = {
  'pt-BR': { short: 'pt', name: 'Português' },
  en: { short: 'en', name: 'English' },
}

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value)
}

/** Accepts 'en', 'pt', 'pt-BR' (any case). Returns null when absent or unknown. */
export function localeFromSearch(search: string): Locale | null {
  const raw = new URLSearchParams(search).get(LANG_PARAM)?.toLowerCase()
  if (raw === 'en') return 'en'
  if (raw === 'pt' || raw === 'pt-br') return 'pt-BR'
  return null
}

/**
 * Reflects the locale in the URL without reloading. The default locale has no
 * parameter, so the canonical address stays clean. Hash (section anchor) is kept.
 */
export function writeLocaleToUrl(locale: Locale): void {
  const url = new URL(window.location.href)
  if (locale === DEFAULT_LOCALE) url.searchParams.delete(LANG_PARAM)
  else url.searchParams.set(LANG_PARAM, locale)
  window.history.replaceState(window.history.state, '', url)
}
