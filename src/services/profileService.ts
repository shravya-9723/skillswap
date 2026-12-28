import { doc, getDoc, serverTimestamp, setDoc, Timestamp, updateDoc } from 'firebase/firestore'
import { requireDb } from '../lib/firebase'
import type { ExperienceLevel, LearningFormat, ProfileFormInput, UserProfile } from '../types/platform'
import { normalizeSkillList } from '../utils/matching'

function toMillis(value: unknown): number {
  if (value instanceof Timestamp) return value.toMillis()
  if (typeof value === 'number') return value
  return Date.now()
}

function mapProfile(uid: string, data: Record<string, unknown>): UserProfile {
  return {
    uid,
    displayName: typeof data.displayName === 'string' ? data.displayName : 'Student',
    bio: typeof data.bio === 'string' ? data.bio : '',
    teachSkills: Array.isArray(data.teachSkills)
      ? data.teachSkills.filter((item): item is string => typeof item === 'string')
      : [],
    learnSkills: Array.isArray(data.learnSkills)
      ? data.learnSkills.filter((item): item is string => typeof item === 'string')
      : [],
    experienceLevel: (data.experienceLevel as ExperienceLevel) ?? 'Beginner',
    learningFormat: (data.learningFormat as LearningFormat) ?? 'Online',
    availability: typeof data.availability === 'string' ? data.availability : '',
    photoUrl: typeof data.photoUrl === 'string' ? data.photoUrl : '',
    createdAt: toMillis(data.createdAt),
    updatedAt: toMillis(data.updatedAt),
  }
}

export function isValidOptionalPhotoUrl(raw: string): boolean {
  const trimmed = raw.trim()
  if (!trimmed) return true
  try {
    const parsed = new URL(trimmed)
    return parsed.protocol === 'https:'
  } catch {
    return false
  }
}

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  const db = requireDb()
  const snap = await getDoc(doc(db, 'users', uid))
  if (!snap.exists()) return null
  return mapProfile(snap.id, snap.data() as Record<string, unknown>)
}

export async function createOrSaveUserProfile(
  uid: string,
  input: ProfileFormInput,
): Promise<UserProfile> {
  const db = requireDb()
  const ref = doc(db, 'users', uid)
  const existing = await getDoc(ref)

  const sanitized = {
    displayName: input.displayName.trim(),
    bio: input.bio.trim(),
    teachSkills: normalizeSkillList(input.teachSkills).slice(0, 15),
    learnSkills: normalizeSkillList(input.learnSkills).slice(0, 15),
    experienceLevel: input.experienceLevel,
    learningFormat: input.learningFormat,
    availability: input.availability.trim(),
    photoUrl: input.photoUrl.trim(),
    updatedAt: serverTimestamp(),
  }

  if (existing.exists()) {
    await updateDoc(ref, sanitized)
  } else {
    await setDoc(ref, {
      ...sanitized,
      createdAt: serverTimestamp(),
    })
  }

  const fresh = await getDoc(ref)
  return mapProfile(fresh.id, fresh.data() as Record<string, unknown>)
}
