import { useTranslation } from 'react-i18next'
import { Section } from '@/components/ui/Section'
import { projects, skills } from '@/data'
import { useLocale } from '@/hooks/useLocale'
import { localize } from '@/lib/localize'
import { SECTIONS } from '@/lib/sections'
import type { SkillGroup } from '@/types'

const meta = SECTIONS[1]
const GROUPS: readonly SkillGroup[] = ['data', 'frontend', 'backend', 'tools']
const titleById = new Map(projects.map((p) => [p.id, p.title]))

export function Skills() {
  const { t } = useTranslation()
  const locale = useLocale()

  return (
    <Section id={meta.id} number={meta.number} title={t(meta.navKey)}>
      <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
        {GROUPS.map((group) => {
          const items = skills
            .filter((s) => s.group === group)
            .sort((a, b) => Number(b.highlight) - Number(a.highlight))
          return (
            <div key={group}>
              <h3 className="flex items-center gap-2 font-mono text-xs text-ink-subtle">
                <span aria-hidden="true" className="text-accent">
                  ▸
                </span>
                {t(`skills.group.${group}`)}
                <span aria-hidden="true" className="ml-auto tabular-nums">
                  {String(items.length).padStart(2, '0')}
                </span>
              </h3>
              <ul className="mt-2 divide-y divide-line border-y border-line">
                {items.map((skill) => {
                  const name = localize(skill.name, locale)
                  return (
                    <li key={name} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 py-2">
                      <span className={skill.highlight ? 'font-medium text-ink' : 'text-ink-muted'}>{name}</span>
                      {skill.usedIn.length > 0 ? (
                        <span className="font-mono text-xs text-ink-subtle">
                          <span className="sr-only">{t('skills.usedIn')} </span>
                          <span aria-hidden="true">→ </span>
                          {skill.usedIn.map((id, i) => (
                            <span key={id}>
                              {i > 0 && ', '}
                              <a href={`#projeto-${id}`} className="underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-ink">
                                {titleById.get(id) ?? id}
                              </a>
                            </span>
                          ))}
                        </span>
                      ) : (
                        <span className="font-mono text-xs text-ink-subtle italic">{t('skills.studying')}</span>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
