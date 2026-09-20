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

/** Which i18n key provides <title>; the résumé entry overrides it. */
let titleKey: 'meta.title' | 'resume.title' = 'meta.title'
export function setDocumentTitleKey(key: typeof titleKey) {
  titleKey = key
  syncDocument(i18n.language)
}

/** Keep the document (lang, title, description) and the URL in step with the language. */
function syncDocument(lng: string) {
  const locale = isLocale(lng) ? lng : DEFAULT_LOCALE
  document.documentElement.lang = locale
  document.title = i18n.t(titleKey)
  document.querySelector('meta[name="description"]')?.setAttribute('content', i18n.t('meta.description'))
  writeLocaleToUrl(locale)
}

i18n.on('languageChanged', syncDocument)
syncDocument(i18n.language)

export default i18n
