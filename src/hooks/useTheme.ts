import { useCallback, useEffect, useState } from 'react'
import {
  applyTheme,
  getStoredTheme,
  onSystemThemeChange,
  persistTheme,
  resolveTheme,
  type Theme,
} from '@/lib/theme'

interface UseThemeResult {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
}

/**
 * Reads the theme already applied by the inline script in index.html,
 * so the first React render never disagrees with what the browser painted.
 */
export function useTheme(): UseThemeResult {
  const [theme, setThemeState] = useState<Theme>(resolveTheme)

  const setTheme = useCallback((next: Theme) => {
    applyTheme(next)
    persistTheme(next)
    setThemeState(next)
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }, [theme, setTheme])

  // Follow OS changes only while the user has no explicit preference stored.
  useEffect(() => {
    return onSystemThemeChange((systemTheme) => {
      if (getStoredTheme() !== null) return
      applyTheme(systemTheme)
      setThemeState(systemTheme)
    })
  }, [])

  return { theme, setTheme, toggleTheme }
}
