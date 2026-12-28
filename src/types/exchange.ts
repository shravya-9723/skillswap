export interface SkillExchange {
  id: string
  fullName: string
  teachSkill: string
  learnSkill: string
  createdAt: string
}

export interface ExchangeFormValues {
  fullName: string
  teachSkill: string
  learnSkill: string
}

export type ExchangeFormErrors = Partial<Record<keyof ExchangeFormValues, string>>

export type ExchangeFieldTarget = 'teach' | 'learn'

export interface ExchangePrefillRequest {
  field: ExchangeFieldTarget
  skillName: string
  requestId: number
}

export const EXCHANGE_STORAGE_KEY = 'skillswap_exchanges'
