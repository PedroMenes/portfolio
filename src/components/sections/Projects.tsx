import { useTranslation } from 'react-i18next'
import { Chip } from '@/components/ui/Chip'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { Section } from '@/components/ui/Section'
import { projects } from '@/data'
import { useLocale } from '@/hooks/useLocale'
import { formatPeriod } from '@/lib/format'
import { localize } from '@/lib/localize'
import { SECTIONS } from '@/lib/sections'
import type { Project } from '@/types'

const meta = SECTIONS[0]

export function Projects() {
  const { t } = useTranslation()
  return (
    <Section id={meta.id} number={meta.number} title={t(meta.navKey)}>
      <ol className="divide-y divide-line border-y border-line">
        {projects.map((project, index) => (
          <li key={project.id}>
            <ProjectEntry project={project} index={index + 1} />
          </li>
        ))}
      </ol>
    </Section>
  )
}

interface ProjectEntryProps {
  project: Project
  index: number
}

function ProjectEntry({ project, index }: ProjectEntryProps) {
  const { t } = useTranslation()
  const locale = useLocale()
  const headingId = `projeto-${project.id}`
  const hasLinks = project.links.repo !== null || project.links.demo !== null

  // Always visible: role (team projects) + outcome. Problem and approach
  // sit behind a native <details> — shorter page, keyboard-accessible for free.
  const visible: readonly Field[] = [
    ...(project.role ? [{ key: 'role', label: t('projects.role'), text: localize(project.role, locale) }] : []),
    { key: 'outcome', label: t('projects.outcome'), text: localize(project.outcome, locale), emphasis: true },
  ]
  const expandable: readonly Field[] = [
    { key: 'problem', label: t('projects.problem'), text: localize(project.problem, locale) },
    { key: 'approach', label: t('projects.approach'), text: localize(project.approach, locale) },
  ]

  return (
    <article aria-labelledby={headingId} className="grid gap-6 py-8 sm:py-10 lg:grid-cols-[minmax(0,18rem)_1fr] lg:gap-10">
      {/* Identity column */}
      <header>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-ink-subtle">
          <span className="tabular-nums">{String(index).padStart(2, '0')}</span>
          <span>{formatPeriod(project.period, t('common.present'))}</span>
          <span className={project.status === 'active' ? 'text-accent' : ''}>
            {t(`projects.status.${project.status}`)}
          </span>
        </p>
        <h3 id={headingId} className="mt-2 text-2xl font-semibold tracking-tight text-ink">
          {project.title}
        </h3>
        <p className="mt-2 text-ink-muted">{localize(project.tagline, locale)}</p>

        <ul aria-label="stack" className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <li key={tech}>
              <Chip>{tech}</Chip>
            </li>
          ))}
        </ul>

        <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-mono text-sm">
          {project.links.repo && <ExternalLink href={project.links.repo}>{t('projects.repo')}</ExternalLink>}
          {project.links.demo && <ExternalLink href={project.links.demo}>{t('projects.demo')}</ExternalLink>}
          {!hasLinks && (
            <span className="text-ink-subtle">
              {project.privateCode ? t('projects.privateCode') : t('projects.unpublished')}
            </span>
          )}
        </p>
        {project.demoNote && (
          <p className="mt-1.5 font-mono text-xs text-ink-subtle">
            <span aria-hidden="true">// </span>
            {localize(project.demoNote, locale)}
          </p>
        )}
      </header>

      {/* The record: outcome first, the reasoning on demand */}
      <div>
        <dl className="grid gap-4">
          {visible.map((field) => (
            <RecordRow key={field.key} field={field} glyph="├" />
          ))}
        </dl>
        <details className="group mt-4">
          <summary className="flex cursor-pointer list-none items-baseline gap-x-2 font-mono text-sm leading-6 text-ink-muted transition-colors hover:text-ink [&::-webkit-details-marker]:hidden">
            <span aria-hidden="true" className="w-5 shrink-0 text-line-strong select-none">
              <span className="group-open:hidden">└</span>
              <span className="hidden group-open:inline">├</span>
            </span>
            <span className="underline underline-offset-4 group-open:hidden">{t('projects.readMore')}</span>
            <span className="hidden underline underline-offset-4 group-open:inline">{t('projects.readLess')}</span>
          </summary>
          <dl className="mt-4 grid gap-4">
            {expandable.map((field, i) => (
              <RecordRow key={field.key} field={field} glyph={i === expandable.length - 1 ? '└' : '├'} />
            ))}
          </dl>
        </details>
      </div>
    </article>
  )
}

interface Field {
  key: string
  label: string
  text: string
  emphasis?: boolean
}

function RecordRow({ field, glyph }: { field: Field; glyph: '├' | '└' }) {
  return (
    <div className="grid grid-cols-[1.25rem_1fr] gap-x-2 sm:grid-cols-[1.25rem_7rem_1fr]">
      <span aria-hidden="true" className="font-mono text-sm leading-6 text-line-strong select-none">
        {glyph}
      </span>
      <dt className="font-mono text-sm leading-6 text-ink-subtle">{field.label}</dt>
      <dd className={`col-start-2 leading-6 sm:col-start-auto ${field.emphasis ? 'text-ink' : 'text-ink-muted'}`}>
        {field.text}
      </dd>
    </div>
  )
}
