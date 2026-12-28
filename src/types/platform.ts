import type { SkillCategory } from '../data/skills'

export type ExperienceLevel = 'Beginner' | 'Intermediate' | 'Advanced'
export type LearningFormat = 'Online' | 'In-person'
export type RequestStatus = 'pending' | 'accepted' | 'rejected' | 'cancelled'

export const EXPERIENCE_LEVELS: readonly ExperienceLevel[] = [
  'Beginner',
  'Intermediate',
  'Advanced',
] as const

export const LEARNING_FORMATS: readonly LearningFormat[] = [
  'Online',
  'In-person',
] as const

export const REPORT_REASONS = [
  'Inappropriate content',
  'Misleading information',
  'Spam or promotion',
  'Impersonation',
  'Other',
] as const

export type ReportReason = (typeof REPORT_REASONS)[number]

/** Public student profile document stored at users/{uid} (never includes private email). */
export interface UserProfile {
  uid: string
  displayName: string
  bio: string
  teachSkills: string[]
  learnSkills: string[]
  experienceLevel: ExperienceLevel
  learningFormat: LearningFormat
  availability: string
  photoUrl: string
  createdAt: number
  updatedAt: number
}

export interface ProfileFormInput {
  displayName: string
  bio: string
  teachSkills: string[]
  learnSkills: string[]
  experienceLevel: ExperienceLevel
  learningFormat: LearningFormat
  availability: string
  photoUrl: string
}

/** Public exchange opportunity stored at exchangeListings/{listingId}. */
export interface ExchangeListing {
  id: string
  ownerId: string
  ownerName: string
  teachSkills: string[]
  learnSkills: string[]
  description: string
  category: SkillCategory
  experienceLevel: ExperienceLevel
  learningFormat: LearningFormat
  availability: string
  createdAt: number
  updatedAt: number
}

export interface ListingFormInput {
  teachSkills: string[]
  learnSkills: string[]
  description: string
  category: SkillCategory
  experienceLevel: ExperienceLevel
  learningFormat: LearningFormat
  availability: string
}

/** Exchange request stored at exchangeRequests/{listingId}__{senderId}. */
export interface ExchangeRequest {
  id: string
  listingId: string
  senderId: string
  senderName: string
  recipientId: string
  recipientName: string
  teachSkill: string
  learnSkill: string
  note: string
  status: RequestStatus
  createdAt: number
  updatedAt: number
}

/** Private bookmark stored at bookmarks/{userId}__{listingId}. */
export interface BookmarkRecord {
  id: string
  userId: string
  listingId: string
  createdAt: number
}

export interface GoalMilestone {
  id: string
  title: string
  completed: boolean
}

/** Learning goal shared by the two participants of an accepted exchange. */
export interface LearningGoal {
  id: string
  exchangeRequestId: string
  ownerId: string
  participantIds: string[]
  title: string
  description: string
  milestones: GoalMilestone[]
  createdAt: number
  updatedAt: number
}

/** Private write-only listing report stored at reports/{reportId}. */
export interface ListingReportInput {
  listingId: string
  reason: ReportReason
  explanation: string
}

export interface SkillMatchResult {
  listing: ExchangeListing
  score: number
  direction: 'mutual' | 'one-way-teach' | 'one-way-learn'
  matchedYouTeach: string[]
  matchedYouLearn: string[]
  reason: string
}

export type AppView =
  | 'home'
  | 'exchanges'
  | 'matches'
  | 'requests'
  | 'saved'
  | 'profile'
