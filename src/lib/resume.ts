import { projects } from '@/data'
import type { Locale, Project } from '@/types'
import { DEFAULT_LOCALE, LANG_PARAM } from './locale'

/** Clean URL served by vercel.json `cleanUrls`; in dev it is /curriculo.html. */
export const RESUME_PATH = import.meta.env.DEV ? '/curriculo.html' : '/curriculo'

export function resumeHref(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? RESUME_PATH : `${RESUME_PATH}?${LANG_PARAM}=${locale}`
}

/** How many projects the résumé may list, so it stays within two A4 pages. */
export const RESUME_MAX_PROJECTS = 4

/**
 * The projects worth printing: the strongest ones, never repeated.
 *
 * 1. A project already described by an Experience entry is skipped — the
 *    résumé tells that work once, in more detail, under Experience.
 * 2. Of what is left, only `featured` ones, in the relevance order of
 *    projects.ts, capped at RESUME_MAX_PROJECTS.
 *
 * Adding a stronger project at the top of projects.ts is enough to promote it;
 * the weakest one drops off on its own.
 */
export function resumeProjects(): readonly Project[] {
  return projects
    .filter((project) => project.experienceId === null && project.featured)
    .slice(0, RESUME_MAX_PROJECTS)
}
