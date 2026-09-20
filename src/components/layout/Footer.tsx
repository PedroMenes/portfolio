import { useTranslation } from 'react-i18next'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { profile } from '@/data'

export function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-content flex-col gap-3 px-4 py-8 font-mono text-xs text-ink-subtle sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          {t('footer.rights', { year, name: profile.name })}
          <span aria-hidden="true"> · </span>
          <span className="block sm:inline">{t('footer.builtWith')}</span>
        </p>
        <p className="flex flex-wrap gap-x-5">
          <ExternalLink href={profile.links.github} className="text-ink-muted no-underline hover:text-ink">
            github.com/{profile.handle}
          </ExternalLink>
          {profile.links.source && (
            <ExternalLink href={profile.links.source} className="text-ink-muted no-underline hover:text-ink">
              {t('footer.source')}
            </ExternalLink>
          )}
        </p>
      </div>
    </footer>
  )
}
