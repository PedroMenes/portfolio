import { useTranslation } from 'react-i18next'
import { MAIN_ID } from '@/lib/sections'

/** First focusable element on the page. Visible only while focused. */
export function SkipLink() {
  const { t } = useTranslation()
  return (
    <a
      href={`#${MAIN_ID}`}
      className="sr-only z-50 bg-accent px-3 py-2 font-mono text-sm text-accent-ink focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
    >
      {t('a11y.skipToContent')}
    </a>
  )
}
