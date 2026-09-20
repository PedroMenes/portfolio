import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

interface ExternalLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'target' | 'rel'> {
  href: string
  children: ReactNode
}

/** Opens in a new tab, says so to screen readers, and shows the ↗ marker. */
export function ExternalLink({ href, children, className = '', ...rest }: ExternalLinkProps) {
  const { t } = useTranslation()
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1 text-accent underline underline-offset-4 transition-colors hover:text-ink ${className}`}
      {...rest}
    >
      {children}
      <span aria-hidden="true" className="font-mono text-[0.85em]">↗</span>
      <span className="sr-only"> ({t('a11y.opensInNewTab')})</span>
    </a>
  )
}
