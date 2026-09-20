import { useEffect, useId, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { LanguageToggle } from '@/components/ui/LanguageToggle'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { profile } from '@/data'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { MAIN_ID, SECTIONS } from '@/lib/sections'

const SECTION_IDS = SECTIONS.map((s) => s.id)

export function Header() {
  const { t } = useTranslation()
  const active = useScrollSpy(SECTION_IDS)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuId = useId()

  // Escape closes the mobile menu; growing past the breakpoint discards it.
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    const mql = window.matchMedia('(min-width: 48rem)')
    const onResize = () => {
      if (mql.matches) setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    mql.addEventListener('change', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      mql.removeEventListener('change', onResize)
    }
  }, [menuOpen])

  const navItems = SECTIONS.map(({ id, number, navKey }) => {
    const isActive = id === active
    return (
      <li key={id}>
        <a
          href={`#${id}`}
          aria-current={isActive ? 'true' : undefined}
          onClick={() => setMenuOpen(false)}
          className={`group flex items-baseline gap-2 border-l-2 py-3 pl-3 font-mono text-sm transition-colors md:border-b-2 md:border-l-0 md:py-0 md:pl-0 md:text-xs md:leading-[calc(var(--header-h)-2px)] ${
            isActive
              ? 'border-accent text-ink'
              : 'border-transparent text-ink-muted hover:text-ink'
          }`}
        >
          <span aria-hidden="true" className={isActive ? 'text-accent' : 'text-ink-subtle group-hover:text-ink-subtle'}>
            {number}
          </span>
          {t(navKey)}
        </a>
      </li>
    )
  })

  return (
    <header className="sticky top-0 z-40 h-(--header-h) border-b border-line bg-canvas">
      <div className="mx-auto flex h-full max-w-content items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href={`#${MAIN_ID}`}
          className="font-mono text-sm font-semibold tracking-tight text-ink"
          aria-label={t('a11y.backToTop')}
        >
          {profile.displayName}
          <span aria-hidden="true" className="text-accent">
            _
          </span>
        </a>

        <nav aria-label={t('a11y.mainNav')} className="hidden md:block">
          <ul className="flex items-center gap-5">{navItems}</ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle labels={{ switchToLight: t('a11y.switchToLight'), switchToDark: t('a11y.switchToDark') }} />
          <button
            type="button"
            className="inline-flex size-9 items-center justify-center border border-line text-ink-muted transition-colors hover:border-line-strong hover:text-ink md:hidden"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            aria-label={menuOpen ? t('a11y.closeMenu') : t('a11y.openMenu')}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id={menuId}
          aria-label={t('a11y.mainNav')}
          className="absolute inset-x-0 top-full border-b border-line bg-canvas md:hidden"
        >
          <ul className="mx-auto max-w-content divide-y divide-line px-4 sm:px-6">{navItems}</ul>
        </nav>
      )}
    </header>
  )
}

function MenuIcon() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}
