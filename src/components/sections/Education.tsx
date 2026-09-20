import { useTranslation } from 'react-i18next'
import { Section } from '@/components/ui/Section'
import { Timeline, TimelineItem } from '@/components/ui/Timeline'
import { certifications, education } from '@/data'
import { useLocale } from '@/hooks/useLocale'
import { formatPeriod } from '@/lib/format'
import { localize } from '@/lib/localize'
import { SECTIONS } from '@/lib/sections'

const meta = SECTIONS[3]

export function Education() {
  const { t } = useTranslation()
  const locale = useLocale()

  return (
    <Section id={meta.id} number={meta.number} title={t(meta.navKey)}>
      <Timeline>
        {education.map((item) => (
          <TimelineItem
            key={item.id}
            period={formatPeriod(item.period, t('common.present'))}
            note={
              <span className={item.status === 'in-progress' ? 'text-accent' : undefined}>
                {t(`education.status.${item.status}`)}
              </span>
            }
          >
            <h3 className="text-lg font-semibold tracking-tight text-ink">{localize(item.degree, locale)}</h3>
            <p className="mt-0.5 font-mono text-sm text-ink-muted">{item.institution}</p>
            <p className="mt-0.5 font-mono text-xs text-ink-subtle">{item.location}</p>
          </TimelineItem>
        ))}
      </Timeline>

      <h3 className="mt-10 flex items-center gap-2 font-mono text-xs text-ink-subtle">
        <span aria-hidden="true" className="text-accent">
          ▸
        </span>
        {t('education.certifications')}
      </h3>
      <ul className="mt-2 grid gap-x-10 border-y border-line sm:grid-cols-2 sm:divide-x sm:divide-line">
        {certifications.map((cert) => (
          <li key={cert.id} className="border-b border-line py-4 last:border-b-0 sm:border-b-0 sm:first:pr-10 sm:last:pl-10">
            <p className="font-medium text-ink">
              {cert.name}
              <span className="font-mono text-sm font-normal text-ink-subtle"> · {cert.issuer}</span>
            </p>
            <p className="mt-1 text-sm text-ink-muted">
              <span className="sr-only">{t('education.topics')}: </span>
              {cert.topics[locale].join(' · ')}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
