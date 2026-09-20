import 'i18next'
import type { Translation } from './locales/pt-BR'

// Makes t('nav.projects') type-checked; a typo in a key fails the build.
declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation'
    resources: { translation: Translation }
    returnNull: false
  }
}
