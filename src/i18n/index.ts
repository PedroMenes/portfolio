import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { DEFAULT_LOCALE, isLocale, localeFromSearch, writeLocaleToUrl } from '@/lib/locale'
import { en } from './locales/en'
import { ptBR } from './locales/pt-BR'

const initial = localeFromSearch(window.location.search) ?? DEFAULT_LOCALE

void i18n.use(initReactI18next).init({
  resources: {
    'pt-BR': { translation: ptBR },
    en: { translation: en },
  },
  lng: initial,
  fallbackLng: DEFAULT_LOCALE,
  supportedLngs: ['pt-BR', 'en'],
  interpolation: { escapeValue: false }, // React already escapes
  returnNull: false,
})

/** Keep the document (lang, title, description) and the URL in step with the language. */
function syncDocument(lng: string) {
  const locale = isLocale(lng) ? lng : DEFAULT_LOCALE
  document.documentElement.lang = locale
  document.title = i18n.t('meta.title')
  document.querySelector('meta[name="description"]')?.setAttribute('content', i18n.t('meta.description'))
  writeLocaleToUrl(locale)
}

i18n.on('languageChanged', syncDocument)
syncDocument(i18n.language)

export default i18n
