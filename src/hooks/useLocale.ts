import { useTranslation } from 'react-i18next'
import { DEFAULT_LOCALE, isLocale } from '@/lib/locale'
import type { Locale } from '@/types'

/** The active content locale, narrowed from i18next's language. Re-renders on change. */
export function useLocale(): Locale {
  const { i18n } = useTranslation()
  const lang = i18n.resolvedLanguage ?? i18n.language
  return isLocale(lang) ? lang : DEFAULT_LOCALE
}
