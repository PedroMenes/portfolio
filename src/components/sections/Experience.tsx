import { useTranslation } from 'react-i18next'
import { Chip } from '@/components/ui/Chip'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { Section } from '@/components/ui/Section'
import { Timeline, TimelineItem } from '@/components/ui/Timeline'
import { experience } from '@/data'
import { useLocale } from '@/hooks/useLocale'
import { formatPeriod } from '@/lib/format'
import { localize } from '@/lib/localize'
import { SECTIONS } from '@/lib/sections'

const meta = SECTIONS[2]

export function Experience() {
  const { t } = useTranslation()
  const locale = useLocale()

  return (
    <Section id={meta.id} number={meta.number} title={t(meta.navKey)}>
      <Timeline>
        {experience.map((job) => (
          <TimelineItem key={job.id} period={formatPeriod(job.period, t('common.present'))} note={job.location}>
            <article aria-labelledby={`exp-${job.id}`}>
              <h3 id={`exp-${job.id}`} className="text-lg font-semibold tracking-tight text-ink">
                {localize(job.role, locale)}
              </h3>
              <p className="mt-0.5 font-mono text-sm text-ink-muted">{job.organization}</p>

              <ul className="mt-4 grid gap-1.5 text-ink-muted">
                {job.highlights[locale].map((item) => (
                  <li key={item} className="grid grid-cols-[1rem_1fr] gap-x-2">
                    <span aria-hidden="true" className="font-mono text-line-strong select-none">
                      –
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                <ul aria-label={t('experience.stack')} className="flex flex-wrap gap-1.5">
                  {job.stack.map((tech) => (
                    <li key={tech}>
                      <Chip>{tech}</Chip>
                    </li>
                  ))}
                </ul>
                {job.link && (
                  <ExternalLink href={job.link} className="font-mono text-sm">
                    {t('experience.link')}
                  </ExternalLink>
                )}
              </div>
            </article>
          </TimelineItem>
        ))}
      </Timeline>
    </Section>
  )
}
