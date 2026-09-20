import { useTranslation } from 'react-i18next'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { Section } from '@/components/ui/Section'
import { profile } from '@/data'
import { SECTIONS } from '@/lib/sections'
import { ContactForm } from './ContactForm'

const meta = SECTIONS[5]

export function Contact() {
  const { t } = useTranslation()

  const channels: ReadonlyArray<{ label: string; href: string; text: string; external: boolean }> = [
    { label: t('contact.email'), href: `mailto:${profile.email}`, text: profile.email, external: false },
    { label: t('contact.github'), href: profile.links.github, text: `@${profile.handle}`, external: true },
    ...(profile.links.linkedin
      ? [{ label: t('contact.linkedin'), href: profile.links.linkedin, text: 'linkedin', external: true }]
      : []),
  ]

  return (
    <Section id={meta.id} number={meta.number} title={t(meta.navKey)}>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-16">
        <div>
          <p className="text-lg text-ink">{t('contact.lead')}</p>

          <h3 className="mt-8 flex items-center gap-2 font-mono text-xs text-ink-subtle">
            <span aria-hidden="true" className="text-accent">
              ▸
            </span>
            {t('contact.direct')}
          </h3>
          <dl className="mt-2 divide-y divide-line border-y border-line font-mono text-sm">
            {channels.map(({ label, href, text, external }) => (
              <div key={label} className="grid grid-cols-[5rem_1fr] gap-3 py-2">
                <dt className="text-ink-subtle">{label}</dt>
                <dd className="min-w-0 break-words">
                  {external ? (
                    <ExternalLink href={href}>{text}</ExternalLink>
                  ) : (
                    <a href={href} className="text-accent underline underline-offset-4 transition-colors hover:text-ink">
                      {text}
                    </a>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {profile.formspreeId ? (
          <ContactForm formspreeId={profile.formspreeId} />
        ) : (
          <p className="self-start border border-line bg-surface p-4 font-mono text-sm text-ink-muted">
            {t('contact.formOff')}
          </p>
        )}
      </div>
    </Section>
  )
}
