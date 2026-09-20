import type { Localized, LocalizedList, Period } from './common'

export type EducationStatus = 'in-progress' | 'completed'

export interface Education {
  readonly id: string
  readonly institution: string
  readonly degree: Localized
  readonly location: string
  readonly period: Period
  readonly status: EducationStatus
}

export interface Certification {
  readonly id: string
  readonly name: string
  readonly issuer: string
  readonly topics: LocalizedList
}
