import type { Localized } from './common'

export type SkillGroup = 'data' | 'frontend' | 'backend' | 'tools'

export interface Skill {
  /** Plain string for proper nouns (SQL, React); Localized when it needs translation. */
  readonly name: string | Localized
  readonly group: SkillGroup
  /** Project ids where this skill was actually used — the evidence. */
  readonly usedIn: readonly string[]
  /** Shown first / emphasised within its group. */
  readonly highlight: boolean
}
