import { useTranslation } from 'react-i18next'
import { ButtonLink } from '@/components/ui/Button'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { profile } from '@/data'
import { useLocale } from '@/hooks/useLocale'
import { localize } from '@/lib/localize'
import { resumeHref } from '@/lib/resume'

export function Hero() {
  const { t } = useTranslation()
  const locale = useLocale()

  const record: ReadonlyArray<{ label: string; value: string; accent?: boolean }> = [
    { label: t('hero.name'), value: profile.name },
    { label: t('hero.location'), value: profile.location },
    { label: t('hero.focus'), value: localize(profile.focus, locale) },
    ...(profile.availability
      ? [{ label: t('hero.status'), value: localize(profile.availability, locale), accent: true }]
      : []),
  ]

  return (
    <section aria-labelledby="hero-titulo" className="grid gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_minmax(16rem,20rem)] lg:items-start lg:gap-16">
      <div>
        <p className="font-mono text-xs text-ink-subtle">
          <span aria-hidden="true">// </span>
          {profile.displayName} · @{profile.handle}
        </p>
        <h1 id="hero-titulo" className="mt-4 max-w-[18ch] text-4xl leading-[1.05] font-semibold tracking-tight text-ink sm:text-5xl">
          {localize(profile.headline, locale)}
        </h1>
        <p className="mt-6 max-w-prose text-lg text-ink-muted">{localize(profile.intro, locale)}</p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <ButtonLink href="#projetos">{t('hero.ctaProjects')}</ButtonLink>
          <ButtonLink href="#contato" variant="secondary">
            {t('hero.ctaContact')}
          </ButtonLink>
          <ButtonLink href={resumeHref(locale)} variant="secondary">
            {t('hero.ctaResume')}
          </ButtonLink>
          <ExternalLink href={profile.links.github} className="ml-1 font-mono text-sm">
            github.com/{profile.handle}
          </ExternalLink>
        </div>
      </div>

      {/* The "record": who this is, as a small data sheet. */}
      <div className="border border-line font-mono text-sm">
        <p id="hero-registro" className="flex items-center gap-2 border-b border-line bg-surface px-3 py-1.5 text-xs text-ink-subtle">
          <span aria-hidden="true" className="text-accent">
            ▸
          </span>
          {t('hero.recordLabel')}
        </p>
        <dl aria-labelledby="hero-registro">
          {record.map(({ label, value, accent }) => (
            <div key={label} className="grid grid-cols-[6rem_1fr] gap-3 border-b border-line px-3 py-2 last:border-b-0">
              <dt className="text-ink-subtle">{label}</dt>
              <dd className={accent ? 'text-accent' : 'text-ink'}>
                {accent && (
                  <span aria-hidden="true" className="mr-1.5 inline-block size-1.5 translate-y-[-1px] rounded-full bg-accent" />
                )}
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
