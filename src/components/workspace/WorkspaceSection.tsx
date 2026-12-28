import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  Bookmark,
  Compass,
  GitCompareArrows,
  Inbox,
  LogIn,
  User,
} from 'lucide-react'
import { useAuth } from '../../context/useAuth'
import { getUserProfile } from '../../services/profileService'
import {
  createLearningGoal,
  deleteExchangeListing,
  deleteLearningGoal,
  fetchExchangeListings,
  fetchUserBookmarks,
  fetchUserLearningGoals,
  fetchUserRequests,
  publishExchangeListing,
  removeBookmark,
  saveBookmark,
  sendExchangeRequest,
  submitListingReport,
  updateExchangeRequestStatus,
  updateLearningGoal,
} from '../../services/exchangeService'
import type {
  AppView,
  BookmarkRecord,
  ExchangeListing,
  ExchangeRequest,
  GoalMilestone,
  LearningGoal,
  ListingFormInput,
  ReportReason,
  RequestStatus,
  UserProfile,
} from '../../types/platform'
import { computeCompatibleMatches } from '../../utils/matching'
import { ExploreExchangesView } from './ExploreExchangesView'
import { FirebaseNotice } from './FirebaseNotice'
import { MatchesView } from './MatchesView'
import { ProfileView } from './ProfileView'
import { PublicProfileDialog } from './PublicProfileDialog'
import { ReportListingDialog } from './ReportListingDialog'
import { RequestsView } from './RequestsView'
import { SavedExchangesView } from './SavedExchangesView'

interface WorkspaceSectionProps {
  activeView: Exclude<AppView, 'home'>
  onNavigate: (view: AppView) => void
  onOpenAuth: (mode?: 'login' | 'register') => void
  onJumpToLocalDrafts: () => void
}

const TABS: readonly { id: Exclude<AppView, 'home'>; label: string; icon: typeof Compass }[] = [
  { id: 'exchanges', label: 'Explore Exchanges', icon: Compass },
  { id: 'matches', label: 'Matches', icon: GitCompareArrows },
  { id: 'requests', label: 'Requests & Goals', icon: Inbox },
  { id: 'saved', label: 'Saved', icon: Bookmark },
  { id: 'profile', label: 'Profile', icon: User },
] as const

export function WorkspaceSection({
  activeView,
  onNavigate,
  onOpenAuth,
  onJumpToLocalDrafts,
}: WorkspaceSectionProps) {
  const { user, profile, loading: authLoading, isConfigured } = useAuth()

  const [listings, setListings] = useState<ExchangeListing[]>([])
  const [bookmarks, setBookmarks] = useState<BookmarkRecord[]>([])
  const [sentRequests, setSentRequests] = useState<ExchangeRequest[]>([])
  const [receivedRequests, setReceivedRequests] = useState<ExchangeRequest[]>([])
  const [goals, setGoals] = useState<LearningGoal[]>([])
  const [dataLoading, setDataLoading] = useState(false)
  const [dataError, setDataError] = useState<string | null>(null)

  const [viewingProfile, setViewingProfile] = useState<UserProfile | null>(null)
  const [profileLoading, setProfileLoading] = useState(false)
  const [profileError, setProfileError] = useState<string | null>(null)

  const [reportingListing, setReportingListing] = useState<ExchangeListing | null>(null)

  useEffect(() => {
    if (!isConfigured || !user) return
    let active = true

    Promise.all([
      fetchExchangeListings(),
      fetchUserBookmarks(user.uid),
      fetchUserRequests(user.uid),
      fetchUserLearningGoals(user.uid),
    ])
      .then(([nextListings, nextBookmarks, reqs, nextGoals]) => {
        if (!active) return
        setListings(nextListings)
        setBookmarks(nextBookmarks)
        setSentRequests(reqs.sent)
        setReceivedRequests(reqs.received)
        setGoals(nextGoals)
        setDataError(null)
        setDataLoading(false)
      })
      .catch((err: unknown) => {
        if (!active) return
        setDataError(
          err instanceof Error
            ? err.message
            : 'Could not load workspace data from Firestore.',
        )
        setDataLoading(false)
      })

    return () => {
      active = false
    }
  }, [isConfigured, user])

  const bookmarkedIds = useMemo(
    () => new Set(bookmarks.map((b) => b.listingId)),
    [bookmarks],
  )

  const savedListings = useMemo(
    () => listings.filter((listing) => bookmarkedIds.has(listing.id)),
    [listings, bookmarkedIds],
  )

  const sentRequestsByListingId = useMemo(() => {
    const map = new Map<string, ExchangeRequest>()
    for (const req of sentRequests) {
      map.set(req.listingId, req)
    }
    return map
  }, [sentRequests])

  const matches = useMemo(
    () => (user ? computeCompatibleMatches(user.uid, profile, listings) : []),
    [user, profile, listings],
  )

  const handleViewProfile = useCallback(async (uid: string) => {
    setProfileLoading(true)
    setProfileError(null)
    setViewingProfile(null)
    try {
      const loaded = await getUserProfile(uid)
      if (!loaded) {
        setProfileError('This student profile could not be found.')
      } else {
        setViewingProfile(loaded)
      }
    } catch (err) {
      setProfileError(err instanceof Error ? err.message : 'Could not load profile.')
    } finally {
      setProfileLoading(false)
    }
  }, [])

  const handlePublishListing = async (input: ListingFormInput) => {
    if (!user) throw new Error('Sign in to publish an exchange.')
    const ownerName = profile?.displayName ?? user.displayName ?? 'Student'
    const created = await publishExchangeListing(user.uid, ownerName, input)
    setListings((prev) => [created, ...prev])
  }

  const handleDeleteListing = async (listingId: string) => {
    await deleteExchangeListing(listingId)
    setListings((prev) => prev.filter((item) => item.id !== listingId))
  }

  const handleToggleBookmark = async (listingId: string) => {
    if (!user) return
    if (bookmarkedIds.has(listingId)) {
      await removeBookmark(user.uid, listingId)
      setBookmarks((prev) => prev.filter((b) => b.listingId !== listingId))
    } else {
      const added = await saveBookmark(user.uid, listingId)
      setBookmarks((prev) => [added, ...prev])
    }
  }

  const handleSendRequest = async (
    listing: ExchangeListing,
    teachSkill: string,
    learnSkill: string,
    note: string,
  ) => {
    if (!user) throw new Error('Sign in to send an exchange request.')
    const senderName = profile?.displayName ?? user.displayName ?? 'Student'
    const created = await sendExchangeRequest({
      listing,
      senderId: user.uid,
      senderName,
      teachSkill,
      learnSkill,
      note,
    })
    setSentRequests((prev) => [created, ...prev])
  }

  const handleUpdateRequestStatus = async (
    request: ExchangeRequest,
    nextStatus: Exclude<RequestStatus, 'pending'>,
  ) => {
    if (!user) return
    const updated = await updateExchangeRequestStatus(request, user.uid, nextStatus)
    setSentRequests((prev) => prev.map((r) => (r.id === updated.id ? updated : r)))
    setReceivedRequests((prev) => prev.map((r) => (r.id === updated.id ? updated : r)))
  }

  const handleCreateGoal = async (
    request: ExchangeRequest,
    title: string,
    description: string,
    milestoneTitles: string[],
  ) => {
    if (!user) return
    const milestones: GoalMilestone[] = milestoneTitles.map((mTitle, idx) => ({
      id: `m-${Date.now()}-${idx}`,
      title: mTitle,
      completed: false,
    }))
    const created = await createLearningGoal({
      exchangeRequest: request,
      ownerId: user.uid,
      title,
      description,
      milestones,
    })
    setGoals((prev) => [created, ...prev])
  }

  const handleUpdateGoal = async (
    goalId: string,
    title: string,
    description: string,
    milestones: GoalMilestone[],
  ) => {
    const updated = await updateLearningGoal(goalId, { title, description, milestones })
    setGoals((prev) => prev.map((g) => (g.id === updated.id ? updated : g)))
  }

  const handleDeleteGoal = async (goalId: string) => {
    await deleteLearningGoal(goalId)
    setGoals((prev) => prev.filter((g) => g.id !== goalId))
  }

  const handleSubmitReport = async (reason: ReportReason, explanation: string) => {
    if (!user || !reportingListing) return
    await submitListingReport(user.uid, {
      listingId: reportingListing.id,
      reason,
      explanation,
    })
  }

  return (
    <section className="mx-auto min-h-[70vh] max-w-7xl px-4 pb-24 pt-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 self-start rounded-full border border-white/[0.1] bg-white/[0.04] px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-white/25 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to SkillSwap Home
        </button>

        {/* Workspace sub-navigation tabs */}
        <nav aria-label="Student exchange workspace" className="flex flex-wrap gap-1.5">
          {TABS.map((tab) => {
            const Icon = tab.icon
            const active = activeView === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => onNavigate(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-violet-300/45 bg-violet-600/85 text-white'
                    : 'border-white/[0.08] bg-white/[0.03] text-slate-300 hover:border-white/20 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </nav>
      </div>

      {/* State gates */}
      {!isConfigured ? (
        <FirebaseNotice onJumpToLocalDrafts={onJumpToLocalDrafts} />
      ) : authLoading ? (
        <div className="glass-panel rounded-3xl p-12 text-center text-sm text-slate-400">
          Checking authentication state...
        </div>
      ) : !user ? (
        <div className="glass-panel-strong rounded-[2rem] p-10 text-center sm:p-12">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Sign in to access your SkillSwap workspace
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-300">
            Student profiles, exchange listings, complementary matches, requests, bookmarks, and
            learning goals are protected for signed-in students.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="btn-primary px-6 py-3 text-sm"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              Sign In
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('register')}
              className="btn-secondary px-6 py-3 text-sm"
            >
              Create Account
            </button>
          </div>
        </div>
      ) : (
        <>
          {dataError ? (
            <div className="mb-6 rounded-2xl border border-rose-400/25 bg-rose-500/10 p-4 text-sm text-rose-200">
              {dataError}
            </div>
          ) : null}

          {activeView === 'exchanges' ? (
            <ExploreExchangesView
              currentUid={user.uid}
              defaultTeach={profile?.teachSkills.join(', ') ?? ''}
              defaultLearn={profile?.learnSkills.join(', ') ?? ''}
              defaultLevel={profile?.experienceLevel ?? 'Beginner'}
              defaultFormat={profile?.learningFormat ?? 'Online'}
              defaultAvailability={profile?.availability ?? ''}
              listings={listings}
              bookmarkedIds={bookmarkedIds}
              sentRequestsByListingId={sentRequestsByListingId}
              loading={dataLoading}
              onPublishListing={handlePublishListing}
              onDeleteListing={handleDeleteListing}
              onToggleBookmark={handleToggleBookmark}
              onSendRequest={handleSendRequest}
              onViewProfile={handleViewProfile}
              onReportListing={setReportingListing}
            />
          ) : activeView === 'matches' ? (
            <MatchesView
              profile={profile}
              matches={matches}
              sentRequestsByListingId={sentRequestsByListingId}
              onGoToProfile={() => onNavigate('profile')}
              onGoToExchanges={() => onNavigate('exchanges')}
              onViewProfile={handleViewProfile}
              onQuickSendRequest={() => onNavigate('exchanges')}
            />
          ) : activeView === 'requests' ? (
            <RequestsView
              currentUid={user.uid}
              sentRequests={sentRequests}
              receivedRequests={receivedRequests}
              goals={goals}
              onUpdateStatus={handleUpdateRequestStatus}
              onCreateGoal={handleCreateGoal}
              onUpdateGoal={handleUpdateGoal}
              onDeleteGoal={handleDeleteGoal}
            />
          ) : activeView === 'saved' ? (
            <SavedExchangesView
              listings={savedListings}
              onRemoveBookmark={handleToggleBookmark}
              onViewProfile={handleViewProfile}
              onGoToExchanges={() => onNavigate('exchanges')}
            />
          ) : (
            <ProfileView />
          )}
        </>
      )}

      <PublicProfileDialog
        profile={viewingProfile}
        loading={profileLoading}
        error={profileError}
        onClose={() => {
          setViewingProfile(null)
          setProfileError(null)
        }}
      />

      <ReportListingDialog
        listing={reportingListing}
        onClose={() => setReportingListing(null)}
        onSubmitReport={handleSubmitReport}
      />
    </section>
  )
}
