import { useTranslation } from 'react-i18next'
import { useLocale } from '@/hooks/useLocale'
import { LOCALES, LOCALE_LABELS } from '@/lib/locale'

/** pt / en switch. Current language is pressed; each button is labelled in its own language. */
export function LanguageToggle() {
  const { t, i18n } = useTranslation()
  const current = useLocale()

  return (
    <div role="group" aria-label={t('a11y.language')} className="flex h-9 items-center border border-line font-mono text-xs">
      {LOCALES.map((locale, i) => {
        const active = locale === current
        return (
          <button
            key={locale}
            type="button"
            lang={locale}
            aria-pressed={active}
            aria-label={`${LOCALE_LABELS[locale].short} — ${LOCALE_LABELS[locale].name}`}
            onClick={() => void i18n.changeLanguage(locale)}
            className={`h-full px-2.5 transition-colors ${i > 0 ? 'border-l border-line' : ''} ${
              active ? 'bg-surface text-ink' : 'text-ink-subtle hover:text-ink'
            }`}
          >
            {LOCALE_LABELS[locale].short}
          </button>
        )
      })}
    </div>
  )
}
