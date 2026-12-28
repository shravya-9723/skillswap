import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore'
import { requireDb } from '../lib/firebase'
import type { SkillCategory } from '../data/skills'
import type {
  BookmarkRecord,
  ExchangeListing,
  ExchangeRequest,
  ExperienceLevel,
  GoalMilestone,
  LearningFormat,
  LearningGoal,
  ListingFormInput,
  ListingReportInput,
  RequestStatus,
} from '../types/platform'
import { normalizeSkillList } from '../utils/matching'

function toMillis(value: unknown): number {
  if (value instanceof Timestamp) return value.toMillis()
  if (typeof value === 'number') return value
  return Date.now()
}

function asStringArray(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === 'string')
    : []
}

function mapListing(id: string, data: Record<string, unknown>): ExchangeListing {
  return {
    id,
    ownerId: typeof data.ownerId === 'string' ? data.ownerId : '',
    ownerName: typeof data.ownerName === 'string' ? data.ownerName : 'Student',
    teachSkills: asStringArray(data.teachSkills),
    learnSkills: asStringArray(data.learnSkills),
    description: typeof data.description === 'string' ? data.description : '',
    category: (data.category as SkillCategory) ?? 'Technology',
    experienceLevel: (data.experienceLevel as ExperienceLevel) ?? 'Beginner',
    learningFormat: (data.learningFormat as LearningFormat) ?? 'Online',
    availability: typeof data.availability === 'string' ? data.availability : '',
    createdAt: toMillis(data.createdAt),
    updatedAt: toMillis(data.updatedAt),
  }
}

function mapRequest(id: string, data: Record<string, unknown>): ExchangeRequest {
  return {
    id,
    listingId: typeof data.listingId === 'string' ? data.listingId : '',
    senderId: typeof data.senderId === 'string' ? data.senderId : '',
    senderName: typeof data.senderName === 'string' ? data.senderName : 'Student',
    recipientId: typeof data.recipientId === 'string' ? data.recipientId : '',
    recipientName: typeof data.recipientName === 'string' ? data.recipientName : 'Student',
    teachSkill: typeof data.teachSkill === 'string' ? data.teachSkill : '',
    learnSkill: typeof data.learnSkill === 'string' ? data.learnSkill : '',
    note: typeof data.note === 'string' ? data.note : '',
    status: (data.status as RequestStatus) ?? 'pending',
    createdAt: toMillis(data.createdAt),
    updatedAt: toMillis(data.updatedAt),
  }
}

function mapGoal(id: string, data: Record<string, unknown>): LearningGoal {
  const rawMilestones = Array.isArray(data.milestones) ? data.milestones : []
  const milestones: GoalMilestone[] = rawMilestones
    .filter((item): item is Record<string, unknown> => typeof item === 'object' && item !== null)
    .map((item, idx) => ({
      id: typeof item.id === 'string' ? item.id : `m-${idx}`,
      title: typeof item.title === 'string' ? item.title : '',
      completed: Boolean(item.completed),
    }))

  return {
    id,
    exchangeRequestId: typeof data.exchangeRequestId === 'string' ? data.exchangeRequestId : '',
    ownerId: typeof data.ownerId === 'string' ? data.ownerId : '',
    participantIds: asStringArray(data.participantIds),
    title: typeof data.title === 'string' ? data.title : '',
    description: typeof data.description === 'string' ? data.description : '',
    milestones,
    createdAt: toMillis(data.createdAt),
    updatedAt: toMillis(data.updatedAt),
  }
}

/* ---------- Exchange Listings ---------- */

export async function fetchExchangeListings(): Promise<ExchangeListing[]> {
  const db = requireDb()
  const q = query(collection(db, 'exchangeListings'), orderBy('createdAt', 'desc'))
  const snap = await getDocs(q)
  return snap.docs.map((docSnap) => mapListing(docSnap.id, docSnap.data() as Record<string, unknown>))
}

export async function publishExchangeListing(
  ownerId: string,
  ownerName: string,
  input: ListingFormInput,
): Promise<ExchangeListing> {
  const db = requireDb()
  const teachSkills = normalizeSkillList(input.teachSkills).slice(0, 10)
  const learnSkills = normalizeSkillList(input.learnSkills).slice(0, 10)

  if (teachSkills.length === 0 || learnSkills.length === 0) {
    throw new Error('Please provide at least one skill you can teach and one you want to learn.')
  }

  const ref = await addDoc(collection(db, 'exchangeListings'), {
    ownerId,
    ownerName: ownerName.trim(),
    teachSkills,
    learnSkills,
    description: input.description.trim(),
    category: input.category,
    experienceLevel: input.experienceLevel,
    learningFormat: input.learningFormat,
    availability: input.availability.trim(),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })

  const snap = await getDoc(ref)
  return mapListing(snap.id, snap.data() as Record<string, unknown>)
}

export async function deleteExchangeListing(listingId: string): Promise<void> {
  const db = requireDb()
  await deleteDoc(doc(db, 'exchangeListings', listingId))
}

/* ---------- Exchange Requests ---------- */

export function buildRequestDocId(listingId: string, senderId: string): string {
  return `${listingId}__${senderId}`
}

export async function fetchUserRequests(uid: string): Promise<{
  sent: ExchangeRequest[]
  received: ExchangeRequest[]
}> {
  const db = requireDb()

  const [sentSnap, receivedSnap] = await Promise.all([
    getDocs(query(collection(db, 'exchangeRequests'), where('senderId', '==', uid))),
    getDocs(query(collection(db, 'exchangeRequests'), where('recipientId', '==', uid))),
  ])

  const sent = sentSnap.docs
    .map((d) => mapRequest(d.id, d.data() as Record<string, unknown>))
    .sort((a, b) => b.createdAt - a.createdAt)

  const received = receivedSnap.docs
    .map((d) => mapRequest(d.id, d.data() as Record<string, unknown>))
    .sort((a, b) => b.createdAt - a.createdAt)

  return { sent, received }
}

export async function sendExchangeRequest(params: {
  listing: ExchangeListing
  senderId: string
  senderName: string
  teachSkill: string
  learnSkill: string
  note: string
}): Promise<ExchangeRequest> {
  const db = requireDb()
  const { listing, senderId, senderName, teachSkill, learnSkill, note } = params

  if (senderId === listing.ownerId) {
    throw new Error('You cannot send an exchange request to your own listing.')
  }

  const requestId = buildRequestDocId(listing.id, senderId)
  const ref = doc(db, 'exchangeRequests', requestId)
  const existing = await getDoc(ref)

  if (existing.exists()) {
    const existingStatus = (existing.data() as { status?: RequestStatus }).status
    if (existingStatus === 'pending') {
      throw new Error('You already have a pending request for this listing.')
    }
    throw new Error(`You have already submitted a request for this listing (${existingStatus ?? 'closed'}).`)
  }

  await setDoc(ref, {
    listingId: listing.id,
    senderId,
    senderName: senderName.trim(),
    recipientId: listing.ownerId,
    recipientName: listing.ownerName.trim(),
    teachSkill: teachSkill.trim(),
    learnSkill: learnSkill.trim(),
    note: note.trim(),
    status: 'pending',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })

  const created = await getDoc(ref)
  return mapRequest(created.id, created.data() as Record<string, unknown>)
}

export async function updateExchangeRequestStatus(
  request: ExchangeRequest,
  actorUid: string,
  nextStatus: Exclude<RequestStatus, 'pending'>,
): Promise<ExchangeRequest> {
  const db = requireDb()

  if (request.status !== 'pending') {
    throw new Error('Only pending requests can change status.')
  }

  if (nextStatus === 'cancelled' && actorUid !== request.senderId) {
    throw new Error('Only the sender can cancel a pending request.')
  }

  if (
    (nextStatus === 'accepted' || nextStatus === 'rejected') &&
    actorUid !== request.recipientId
  ) {
    throw new Error('Only the recipient can accept or reject this request.')
  }

  const ref = doc(db, 'exchangeRequests', request.id)
  await updateDoc(ref, {
    status: nextStatus,
    updatedAt: serverTimestamp(),
  })

  const updated = await getDoc(ref)
  return mapRequest(updated.id, updated.data() as Record<string, unknown>)
}

/* ---------- Bookmarks ---------- */

export function buildBookmarkDocId(userId: string, listingId: string): string {
  return `${userId}__${listingId}`
}

export async function fetchUserBookmarks(uid: string): Promise<BookmarkRecord[]> {
  const db = requireDb()
  const snap = await getDocs(query(collection(db, 'bookmarks'), where('userId', '==', uid)))
  return snap.docs.map((d) => {
    const data = d.data() as Record<string, unknown>
    return {
      id: d.id,
      userId: typeof data.userId === 'string' ? data.userId : uid,
      listingId: typeof data.listingId === 'string' ? data.listingId : '',
      createdAt: toMillis(data.createdAt),
    }
  })
}

export async function saveBookmark(uid: string, listingId: string): Promise<BookmarkRecord> {
  const db = requireDb()
  const bookmarkId = buildBookmarkDocId(uid, listingId)
  const ref = doc(db, 'bookmarks', bookmarkId)

  await setDoc(ref, {
    userId: uid,
    listingId,
    createdAt: serverTimestamp(),
  })

  return {
    id: bookmarkId,
    userId: uid,
    listingId,
    createdAt: Date.now(),
  }
}

export async function removeBookmark(uid: string, listingId: string): Promise<void> {
  const db = requireDb()
  const bookmarkId = buildBookmarkDocId(uid, listingId)
  await deleteDoc(doc(db, 'bookmarks', bookmarkId))
}

/* ---------- Learning Goals ---------- */

export async function fetchUserLearningGoals(uid: string): Promise<LearningGoal[]> {
  const db = requireDb()
  const q = query(collection(db, 'learningGoals'), where('participantIds', 'array-contains', uid))
  const snap = await getDocs(q)
  return snap.docs
    .map((d) => mapGoal(d.id, d.data() as Record<string, unknown>))
    .sort((a, b) => b.createdAt - a.createdAt)
}

export async function createLearningGoal(params: {
  exchangeRequest: ExchangeRequest
  ownerId: string
  title: string
  description: string
  milestones: GoalMilestone[]
}): Promise<LearningGoal> {
  const db = requireDb()
  const { exchangeRequest, ownerId, title, description, milestones } = params

  if (exchangeRequest.status !== 'accepted') {
    throw new Error('Learning goals can only be created for accepted exchanges.')
  }

  const participantIds = [exchangeRequest.senderId, exchangeRequest.recipientId]

  const ref = await addDoc(collection(db, 'learningGoals'), {
    exchangeRequestId: exchangeRequest.id,
    ownerId,
    participantIds,
    title: title.trim(),
    description: description.trim(),
    milestones: milestones.slice(0, 20),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })

  const snap = await getDoc(ref)
  return mapGoal(snap.id, snap.data() as Record<string, unknown>)
}

export async function updateLearningGoal(
  goalId: string,
  updates: { title: string; description: string; milestones: GoalMilestone[] },
): Promise<LearningGoal> {
  const db = requireDb()
  const ref = doc(db, 'learningGoals', goalId)
  await updateDoc(ref, {
    title: updates.title.trim(),
    description: updates.description.trim(),
    milestones: updates.milestones.slice(0, 20),
    updatedAt: serverTimestamp(),
  })
  const snap = await getDoc(ref)
  return mapGoal(snap.id, snap.data() as Record<string, unknown>)
}

export async function deleteLearningGoal(goalId: string): Promise<void> {
  const db = requireDb()
  await deleteDoc(doc(db, 'learningGoals', goalId))
}

/* ---------- Listing Reports (write-only) ---------- */

export async function submitListingReport(
  reporterId: string,
  input: ListingReportInput,
): Promise<void> {
  const db = requireDb()
  await addDoc(collection(db, 'reports'), {
    reporterId,
    listingId: input.listingId,
    reason: input.reason,
    explanation: input.explanation.trim(),
    createdAt: serverTimestamp(),
  })
}
