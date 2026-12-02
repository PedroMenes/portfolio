import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Button, ButtonLink } from '@/components/ui/Button'
import { LanguageToggle } from '@/components/ui/LanguageToggle'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { certifications, education, experience, profile, skills } from '@/data'
import { useLocale } from '@/hooks/useLocale'
import { formatPeriod } from '@/lib/format'
import { localize } from '@/lib/localize'
import { resumeProjects } from '@/lib/resume'
import type { SkillGroup } from '@/types'

const GROUPS: readonly SkillGroup[] = ['data', 'frontend', 'backend', 'tools']

/** 'https://github.com/PedroMenes/Animedex' → 'github.com/PedroMenes/Animedex' — what gets printed. */
function displayUrl(url: string): string {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '')
}

/**
 * The résumé is a second view over src/data — same content as the site,
 * laid out for A4. Print rules live in src/styles/print.css.
 */
export function Resume() {
  const { t } = useTranslation()
  const locale = useLocale()
  const present = t('common.present')

  return (
    <>
      <header className="print-hidden sticky top-0 z-40 border-b border-line bg-canvas">
        <div className="mx-auto flex max-w-[210mm] flex-wrap items-center justify-between gap-3 px-6 py-3">
          <ButtonLink href="/" variant="secondary">
            ← {t('resume.backToSite')}
          </ButtonLink>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle labels={{ switchToLight: t('a11y.switchToLight'), switchToDark: t('a11y.switchToDark') }} />
            <Button onClick={() => window.print()}>{t('resume.print')}</Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[210mm] px-6 py-10 text-[0.95rem] leading-relaxed print:p-0">
        <header className="border-b-2 border-ink pb-4">
          <h1 className="text-3xl font-semibold tracking-tight text-ink">{profile.name}</h1>
          <p className="mt-1 text-lg text-ink-muted">{localize(profile.headline, locale)}</p>
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-ink-subtle">
            <span>{profile.location}</span>
            <a href={`mailto:${profile.email}`} className="inline-block py-1 text-ink print:py-0">
              {profile.email}
            </a>
            <Link href={profile.links.github} />
            {profile.links.linkedin && <Link href={profile.links.linkedin} />}
            <Link href={profile.siteUrl} />
          </p>
        </header>

        <ResumeSection title={t('resume.summary')}>
          <p className="text-ink">{localize(profile.intro, locale)}</p>
        </ResumeSection>

        <ResumeSection title={t('nav.experience')}>
          <ul className="grid gap-5">
            {experience.map((job) => (
              <li key={job.id}>
                <article>
                  <Heading
                    title={localize(job.role, locale)}
                    subtitle={job.organization}
                    meta={`${formatPeriod(job.period, present)} · ${job.location}`}
                  />
                  <ul className="mt-1.5 grid gap-0.5 text-ink-muted">
                    {job.highlights[locale].map((item) => (
                      <li key={item} className="grid grid-cols-[0.75rem_1fr]">
                        <span aria-hidden="true" className="text-line-strong">
                          –
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Line label={t('resume.stack')} value={job.stack.join(' · ')} />
                </article>
              </li>
            ))}
          </ul>
        </ResumeSection>

        <ResumeSection title={t('nav.projects')}>
          <ul className="grid gap-5">
            {resumeProjects().map((project) => (
              <li key={project.id}>
                <article>
                  <Heading
                    title={project.title}
                    subtitle={localize(project.tagline, locale)}
                    meta={`${formatPeriod(project.period, present)} · ${t(`projects.status.${project.status}`)}`}
                  />
                  {project.role && <Line label={t('resume.role')} value={localize(project.role, locale)} />}
                  <Line label={t('resume.outcome')} value={localize(project.outcome, locale)} emphasis />
                  <Line label={t('resume.stack')} value={project.stack.join(' · ')} />
                  {(project.links.repo || project.links.demo) && (
                    <p className="mt-0.5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs">
                      {project.links.repo && <Link href={project.links.repo} />}
                      {project.links.demo && <Link href={project.links.demo} />}
                    </p>
                  )}
                </article>
              </li>
            ))}
          </ul>
        </ResumeSection>

        <ResumeSection title={t('nav.skills')}>
          <dl className="grid gap-1.5 sm:grid-cols-[8rem_1fr]">
            {GROUPS.map((group) => {
              const items = skills
                .filter((s) => s.group === group)
                .sort((a, b) => Number(b.highlight) - Number(a.highlight))
              return [
                <dt key={`${group}-dt`} className="font-mono text-xs leading-6 text-ink-subtle">
                  {t(`skills.group.${group}`)}
                </dt>,
                <dd key={`${group}-dd`} className="text-ink-muted">
                  {items.map((skill, i) => (
                    <span key={i}>
                      {i > 0 && ' · '}
                      <span className={skill.highlight ? 'font-medium text-ink' : undefined}>
                        {localize(skill.name, locale)}
                      </span>
                    </span>
                  ))}
                </dd>,
              ]
            })}
          </dl>
        </ResumeSection>

        <ResumeSection title={t('nav.education')}>
          <ul className="grid gap-3">
            {education.map((item) => (
              <li key={item.id}>
                <article>
                  <Heading
                    title={localize(item.degree, locale)}
                    subtitle={`${item.institution} · ${item.location}`}
                    meta={`${formatPeriod(item.period, present)} · ${t(`education.status.${item.status}`)}`}
                  />
                </article>
              </li>
            ))}
          </ul>
          <h3 className="mt-4 font-mono text-xs text-ink-subtle">{t('resume.certifications')}</h3>
          <ul className="mt-1 grid gap-1">
            {certifications.map((cert) => (
              <li key={cert.id} className="text-ink-muted">
                <span className="font-medium text-ink">{cert.name}</span>
                <span className="font-mono text-xs text-ink-subtle"> · {cert.issuer}</span>
                <span> — {cert.topics[locale].join(', ')}</span>
              </li>
            ))}
          </ul>
        </ResumeSection>

        <ResumeSection title={t('resume.languages')}>
          <p className="text-ink-muted">
            {profile.languages.map((lang, i) => (
              <span key={lang.name.en}>
                {i > 0 && ' · '}
                <span className="text-ink">{localize(lang.name, locale)}</span> ({localize(lang.level, locale)})
              </span>
            ))}
          </p>
        </ResumeSection>

        <footer className="mt-8 border-t border-line pt-3 font-mono text-[0.7rem] text-ink-subtle">
          {t('resume.generated', { url: displayUrl(profile.siteUrl), sha: __COMMIT_SHA__, date: __BUILD_DATE__ })}
        </footer>
      </main>
    </>
  )
}

function ResumeSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-6">
      <h2 className="mb-2 border-b border-line pb-1 font-mono text-xs tracking-wider text-accent uppercase">{title}</h2>
      {children}
    </section>
  )
}

function Heading({ title, subtitle, meta }: { title: string; subtitle: string; meta: string }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
      <h3 className="font-semibold text-ink">{title}</h3>
      <span className="font-mono text-xs text-ink-subtle">{meta}</span>
      <p className="basis-full text-ink-muted">{subtitle}</p>
    </div>
  )
}

function Line({ label, value, emphasis = false }: { label: string; value: string; emphasis?: boolean }) {
  return (
    <p className="mt-0.5">
      <span className="font-mono text-xs text-ink-subtle">{label}: </span>
      <span className={emphasis ? 'text-ink' : 'text-ink-muted'}>{value}</span>
    </p>
  )
}

function Link({ href }: { href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="inline-block py-1 text-ink underline decoration-line underline-offset-4 print:py-0">
      {displayUrl(href)}
    </a>
  )
}
