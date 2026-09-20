/**
 * The single registry of navigable sections. Anchor ids are stable,
 * language-independent slugs (they appear in shareable URLs).
 * Order here = order in the page and in the nav.
 */
export const SECTIONS = [
  { id: 'projetos', number: '01', navKey: 'nav.projects' },
  { id: 'habilidades', number: '02', navKey: 'nav.skills' },
  { id: 'experiencia', number: '03', navKey: 'nav.experience' },
  { id: 'formacao', number: '04', navKey: 'nav.education' },
  { id: 'sobre', number: '05', navKey: 'nav.about' },
  { id: 'contato', number: '06', navKey: 'nav.contact' },
] as const

export type SectionId = (typeof SECTIONS)[number]['id']

/** Id of the landmark that "skip to content" and the brand link target. */
export const MAIN_ID = 'conteudo'
