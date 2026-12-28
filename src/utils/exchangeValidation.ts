import type { Skill } from '../data/skills'
import type { ExchangeFormErrors, ExchangeFormValues, SkillExchange } from '../types/exchange'

export function validateExchangeForm(values: ExchangeFormValues): ExchangeFormErrors {
  const errors: ExchangeFormErrors = {}
  const fullName = values.fullName.trim()
  const teachSkill = values.teachSkill.trim()
  const learnSkill = values.learnSkill.trim()

  if (!fullName) {
    errors.fullName = 'Please enter your full name.'
  } else if (fullName.length < 2) {
    errors.fullName = 'Please enter at least 2 characters for your name.'
  }

  if (!teachSkill) {
    errors.teachSkill = 'Please enter a skill you can teach.'
  }

  if (!learnSkill) {
    errors.learnSkill = 'Please enter a skill you want to learn.'
  }

  if (
    teachSkill &&
    learnSkill &&
    teachSkill.toLowerCase() === learnSkill.toLowerCase()
  ) {
    errors.learnSkill = 'Pick two different skills to make an exchange!'
  }

  return errors
}

/**
 * Checks whether two skills are listed as complementary pairings
 * inside the existing SkillSwap catalog. Never guesses unknown pairs.
 */
export function isCatalogComplementaryMatch(
  teachInput: string,
  learnInput: string,
  catalog: readonly Skill[],
): boolean {
  const teach = teachInput.trim().toLowerCase()
  const learn = learnInput.trim().toLowerCase()

  if (!teach || !learn || teach === learn) return false

  const teachSkill = catalog.find((s) => s.name.toLowerCase() === teach)
  const learnSkill = catalog.find((s) => s.name.toLowerCase() === learn)

  const teachRecommendsLearn =
    teachSkill?.greatPairings.some((pairing) => pairing.toLowerCase() === learn) ?? false
  const learnRecommendsTeach =
    learnSkill?.greatPairings.some((pairing) => pairing.toLowerCase() === teach) ?? false

  return teachRecommendsLearn || learnRecommendsTeach
}

export function isSkillExchangeList(input: unknown): input is SkillExchange[] {
  if (!Array.isArray(input)) return false

  return input.every((item) => {
    if (typeof item !== 'object' || item === null) return false
    const record = item as Record<string, unknown>
    return (
      typeof record.id === 'string' &&
      typeof record.fullName === 'string' &&
      typeof record.teachSkill === 'string' &&
      typeof record.learnSkill === 'string' &&
      typeof record.createdAt === 'string'
    )
  })
}

export function formatExchangeDate(isoString: string): string {
  const date = new Date(isoString)
  if (Number.isNaN(date.getTime())) return 'Saved locally'

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function createExchangeId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `exchange-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}
