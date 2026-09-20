import { useEffect, useState } from 'react'

/** Height of the sticky header in px, read from the CSS token so both agree. */
function getHeaderOffset(): number {
  const root = document.documentElement
  const raw = getComputedStyle(root).getPropertyValue('--header-h').trim()
  const rem = parseFloat(getComputedStyle(root).fontSize) || 16
  return raw.endsWith('rem') ? parseFloat(raw) * rem : parseFloat(raw) || 0
}

/** Fraction of the viewport (below the header) that defines the "reading line". */
const READING_LINE_RATIO = 0.25

/**
 * Returns the id of the section being read: the last section (in the given
 * order) whose top has crossed the reading line. Null while still above the
 * first section (hero). At the very bottom of the page the last section wins,
 * even when it is too short to reach the line.
 *
 * Work per scroll event is one rAF with a handful of getBoundingClientRect
 * calls — cheap, deterministic, and immune to IntersectionObserver band edge cases.
 */
export function useScrollSpy(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    let frame = 0

    const compute = () => {
      frame = 0
      const line = getHeaderOffset() + window.innerHeight * READING_LINE_RATIO
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2

      let current: string | null = null
      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= line) current = id
        else break
      }
      if (atBottom && ids.length > 0) current = ids[ids.length - 1] ?? current
      setActive(current)
    }

    const schedule = () => {
      if (frame === 0) frame = requestAnimationFrame(compute)
    }

    compute()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [ids])

  return active
}
