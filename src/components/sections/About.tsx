import { useTranslation } from 'react-i18next'
import { Section } from '@/components/ui/Section'
import { profile } from '@/data'
import { useLocale } from '@/hooks/useLocale'
import { localize } from '@/lib/localize'
import { SECTIONS } from '@/lib/sections'

const meta = SECTIONS[4]

export function About() {
  const { t } = useTranslation()
  const locale = useLocale()

  return (
    <Section id={meta.id} number={meta.number} title={t(meta.navKey)}>
      <div className="grid gap-10 lg:grid-cols-[1fr_minmax(14rem,18rem)] lg:gap-16">
        <div className="grid max-w-prose gap-5 text-lg leading-relaxed text-ink-muted">
          {profile.about[locale].map((paragraph, i) => (
            <p key={i} className={i === 0 ? 'text-ink' : undefined}>
              {paragraph}
            </p>
          ))}
        </div>

        <dl className="self-start border border-line font-mono text-sm">
          <div className="grid grid-cols-[5rem_1fr] gap-3 border-b border-line px-3 py-2">
            <dt className="text-ink-subtle">{t('about.basedIn')}</dt>
            <dd className="text-ink">{profile.location}</dd>
          </div>
          <div className="grid grid-cols-[5rem_1fr] gap-3 px-3 py-2">
            <dt className="text-ink-subtle">{t('about.languages')}</dt>
            <dd>
              <ul className="grid gap-1">
                {profile.languages.map((lang) => (
                  <li key={lang.name.en} className="flex justify-between gap-3">
                    <span className="text-ink">{localize(lang.name, locale)}</span>
                    <span className="text-ink-subtle">{localize(lang.level, locale)}</span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </div>
    </Section>
  )
}
