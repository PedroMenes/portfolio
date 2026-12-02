import type { Skill } from '@/types'
import type { ProjectId } from './projects'

/**
 * No proficiency bars — they are unverifiable. Instead, each skill points to
 * the projects where it was actually used. `usedIn` is type-checked against
 * project ids, so a renamed project breaks the build instead of the link.
 */
type TypedSkill = Omit<Skill, 'usedIn'> & { readonly usedIn: readonly ProjectId[] }

export const skills = [
  // --- data -----------------------------------------------------------------
  { name: 'SQL', group: 'data', usedIn: ['projeto-transformacao', 'media-compose-dashboard', 'dashboard-financeiro', 'animedex', 'workup'], highlight: true },
  { name: 'PostgreSQL', group: 'data', usedIn: ['projeto-transformacao', 'media-compose-dashboard'], highlight: true },
  { name: 'MySQL', group: 'data', usedIn: ['dashboard-financeiro', 'workup'], highlight: true },
  { name: 'SQLite / libSQL', group: 'data', usedIn: ['animedex', 'madruga'], highlight: false },
  { name: 'Python', group: 'data', usedIn: ['media-compose-dashboard', 'madruga'], highlight: true },
  { name: 'pandas', group: 'data', usedIn: ['media-compose-dashboard'], highlight: true },
  { name: 'scikit-learn', group: 'data', usedIn: ['media-compose-dashboard'], highlight: true },
  { name: 'Power BI', group: 'data', usedIn: [], highlight: true },
  { name: 'Excel', group: 'data', usedIn: [], highlight: false },
  { name: { 'pt-BR': 'Modelagem relacional', en: 'Relational modelling' }, group: 'data', usedIn: ['projeto-transformacao', 'media-compose-dashboard', 'dashboard-financeiro', 'animedex'], highlight: false },

  // --- frontend -------------------------------------------------------------
  { name: 'Flutter', group: 'frontend', usedIn: ['projeto-transformacao'], highlight: true },
  { name: 'Dart', group: 'frontend', usedIn: ['projeto-transformacao'], highlight: true },
  { name: 'JavaScript', group: 'frontend', usedIn: ['animedex', 'workup'], highlight: true },
  { name: 'TypeScript', group: 'frontend', usedIn: [], highlight: false },
  { name: 'React', group: 'frontend', usedIn: ['workup'], highlight: true },
  { name: 'HTML5 / CSS3', group: 'frontend', usedIn: ['animedex', 'dashboard-financeiro', 'workup'], highlight: false },
  { name: 'Tailwind CSS', group: 'frontend', usedIn: ['workup'], highlight: false },
  { name: 'Chart.js', group: 'frontend', usedIn: ['dashboard-financeiro'], highlight: false },

  // --- backend --------------------------------------------------------------
  { name: 'Node.js / Express', group: 'backend', usedIn: ['animedex'], highlight: true },
  { name: 'PHP', group: 'backend', usedIn: ['dashboard-financeiro'], highlight: false },
  { name: 'Supabase', group: 'backend', usedIn: ['projeto-transformacao'], highlight: true },
  { name: 'Redis', group: 'backend', usedIn: ['media-compose-dashboard'], highlight: false },
  { name: 'REST APIs', group: 'backend', usedIn: ['animedex', 'workup'], highlight: true },
  { name: { 'pt-BR': 'Autenticação (sessão / JWT)', en: 'Authentication (session / JWT)' }, group: 'backend', usedIn: ['projeto-transformacao', 'animedex', 'workup'], highlight: false },

  // --- tools ----------------------------------------------------------------
  { name: 'Git / GitHub', group: 'tools', usedIn: ['projeto-transformacao', 'media-compose-dashboard', 'madruga', 'animedex', 'dashboard-financeiro', 'workup'], highlight: true },
  { name: 'Docker Compose', group: 'tools', usedIn: ['media-compose-dashboard'], highlight: true },
  { name: { 'pt-BR': 'CI (GitHub Actions)', en: 'CI (GitHub Actions)' }, group: 'tools', usedIn: ['projeto-transformacao', 'media-compose-dashboard'], highlight: true },
  { name: { 'pt-BR': 'Ollama / LLMs locais', en: 'Ollama / local LLMs' }, group: 'tools', usedIn: ['madruga'], highlight: false },
  { name: 'Vercel / Render', group: 'tools', usedIn: ['animedex', 'workup'], highlight: false },
  { name: 'AWS', group: 'tools', usedIn: [], highlight: false },
] as const satisfies readonly TypedSkill[]
