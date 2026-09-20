import type { Locale } from '@/types'
import { DEFAULT_LOCALE, LANG_PARAM } from './locale'

/** Clean URL served by vercel.json `cleanUrls`; in dev it is /curriculo.html. */
export const RESUME_PATH = import.meta.env.DEV ? '/curriculo.html' : '/curriculo'

export function resumeHref(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? RESUME_PATH : `${RESUME_PATH}?${LANG_PARAM}=${locale}`
}
