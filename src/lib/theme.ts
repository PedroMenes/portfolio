/**
 * Theme resolution shared between the inline no-flash script in index.html
 * and the React hook. Keep this file free of React imports.
 *
 * Contract:
 * - `<html data-theme="light|dark">` is the single source of truth for CSS.
 * - localStorage[THEME_STORAGE_KEY] holds the user's explicit choice, or is
 *   absent when they never toggled (in which case we follow the OS).
 */

export const THEMES = ['light', 'dark'] as const
export type Theme = (typeof THEMES)[number]

export const THEME_STORAGE_KEY = 'theme'
export const THEME_ATTRIBUTE = 'data-theme'
const MEDIA_QUERY = '(prefers-color-scheme: dark)'

export function isTheme(value: unknown): value is Theme {
  return typeof value === 'string' && (THEMES as readonly string[]).includes(value)
}

export function getSystemTheme(): Theme {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light'
  return window.matchMedia(MEDIA_QUERY).matches ? 'dark' : 'light'
}

/** Explicit user choice, or null when the user never picked one. */
export function getStoredTheme(): Theme | null {
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY)
    return isTheme(raw) ? raw : null
  } catch {
    return null
  }
}

export function resolveTheme(): Theme {
  return getStoredTheme() ?? getSystemTheme()
}

export function applyTheme(theme: Theme): void {
  const root = document.documentElement
  root.setAttribute(THEME_ATTRIBUTE, theme)
  // Keeps native controls (scrollbars, inputs, form widgets) in sync.
  root.style.colorScheme = theme
}

export function persistTheme(theme: Theme): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // Storage may be unavailable (private mode, quota). Theme still applies for the session.
  }
}

/** Subscribe to OS-level theme changes. Returns an unsubscribe function. */
export function onSystemThemeChange(callback: (theme: Theme) => void): () => void {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {}
  const mql = window.matchMedia(MEDIA_QUERY)
  const handler = (event: MediaQueryListEvent) => callback(event.matches ? 'dark' : 'light')
  mql.addEventListener('change', handler)
  return () => mql.removeEventListener('change', handler)
}
