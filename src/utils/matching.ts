import type { ExchangeListing, SkillMatchResult, UserProfile } from '../types/platform'

export function normalizeSkill(value: string): string {
  return value.trim().replace(/\s+/g, ' ').toLowerCase()
}

export function normalizeSkillList(values: readonly string[]): string[] {
  const seen = new Set<string>()
  const result: string[] = []

  for (const raw of values) {
    const cleaned = raw.trim().replace(/\s+/g, ' ')
    const key = cleaned.toLowerCase()
    if (!cleaned || seen.has(key)) continue
    seen.add(key)
    result.push(cleaned)
  }

  return result
}

export function parseCommaSeparatedSkills(raw: string): string[] {
  return normalizeSkillList(raw.split(','))
}

/**
 * Deterministic bidirectional complementary skill matcher.
 * Never claims AI-powered matching; explains exact overlapping skills clearly.
 */
export function computeCompatibleMatches(
  currentUid: string,
  profile: UserProfile | null,
  listings: readonly ExchangeListing[],
): SkillMatchResult[] {
  if (!profile) return []

  const myTeachMap = new Map<string, string>()
  const myLearnMap = new Map<string, string>()

  for (const skill of profile.teachSkills) {
    const key = normalizeSkill(skill)
    if (key) myTeachMap.set(key, skill.trim())
  }
  for (const skill of profile.learnSkills) {
    const key = normalizeSkill(skill)
    if (key) myLearnMap.set(key, skill.trim())
  }

  if (myTeachMap.size === 0 && myLearnMap.size === 0) return []

  const seenListingOrPair = new Set<string>()
  const matches: SkillMatchResult[] = []

  for (const listing of listings) {
    // Never suggest the current user's own listing
    if (listing.ownerId === currentUid) continue
    if (seenListingOrPair.has(listing.id)) continue

    const matchedYouTeach: string[] = []
    const matchedYouLearn: string[] = []

    const teachSeen = new Set<string>()
    for (const theirLearn of listing.learnSkills) {
      const key = normalizeSkill(theirLearn)
      if (myTeachMap.has(key) && !teachSeen.has(key)) {
        teachSeen.add(key)
        matchedYouTeach.push(myTeachMap.get(key)!)
      }
    }

    const learnSeen = new Set<string>()
    for (const theirTeach of listing.teachSkills) {
      const key = normalizeSkill(theirTeach)
      if (myLearnMap.has(key) && !learnSeen.has(key)) {
        learnSeen.add(key)
        matchedYouLearn.push(myLearnMap.get(key)!)
      }
    }

    if (matchedYouTeach.length === 0 && matchedYouLearn.length === 0) {
      continue
    }

    seenListingOrPair.add(listing.id)

    let direction: SkillMatchResult['direction']
    let reason: string
    let score: number

    if (matchedYouTeach.length > 0 && matchedYouLearn.length > 0) {
      direction = 'mutual'
      score = 100 + matchedYouTeach.length * 10 + matchedYouLearn.length * 10
      reason = `Mutual match: you can teach ${matchedYouTeach.join(', ')} while learning ${matchedYouLearn.join(', ')}.`
    } else if (matchedYouTeach.length > 0) {
      direction = 'one-way-teach'
      score = 40 + matchedYouTeach.length * 10
      reason = `You can teach ${matchedYouTeach.join(', ')}, which this student wants to learn.`
    } else {
      direction = 'one-way-learn'
      score = 40 + matchedYouLearn.length * 10
      reason = `This student teaches ${matchedYouLearn.join(', ')}, which is on your learning list.`
    }

    matches.push({
      listing,
      score,
      direction,
      matchedYouTeach,
      matchedYouLearn,
      reason,
    })
  }

  // Deduplicate exact same owner+skills signatures if duplicated listings exist, keeping highest score
  matches.sort((a, b) => b.score - a.score || b.listing.createdAt - a.listing.createdAt)

  const uniqueResults: SkillMatchResult[] = []
  const seenSignatures = new Set<string>()

  for (const match of matches) {
    const signature = [
      match.listing.ownerId,
      match.listing.teachSkills.map(normalizeSkill).sort().join('|'),
      match.listing.learnSkills.map(normalizeSkill).sort().join('|'),
    ].join('::')

    if (seenSignatures.has(signature)) continue
    seenSignatures.add(signature)
    uniqueResults.push(match)
  }

  return uniqueResults
}
