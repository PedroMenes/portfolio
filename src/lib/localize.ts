import type { Locale, Localized } from '@/types'

/** Resolve a content field for the current locale. Plain strings pass through. */
export function localize(value: string | Localized, locale: Locale): string {
  return typeof value === 'string' ? value : value[locale]
}
