import { useMemo, useState } from 'react'
import {
  AlertCircle,
  Bookmark,
  CalendarClock,
  CheckCircle2,
  Flag,
  MapPin,
  Monitor,
  Plus,
  Search,
  Send,
  Signal,
  Trash2,
  User,
} from 'lucide-react'
import { SKILL_CATEGORIES, type FilterCategory, type SkillCategory } from '../../data/skills'
import {
  EXPERIENCE_LEVELS,
  LEARNING_FORMATS,
  type ExchangeListing,
  type ExchangeRequest,
  type ExperienceLevel,
  type LearningFormat,
  type ListingFormInput,
} from '../../types/platform'
import { parseCommaSeparatedSkills } from '../../utils/matching'

interface ExploreExchangesViewProps {
  currentUid: string
  defaultTeach: string
  defaultLearn: string
  defaultLevel: ExperienceLevel
  defaultFormat: LearningFormat
  defaultAvailability: string
  listings: readonly ExchangeListing[]
  bookmarkedIds: Set<string>
  sentRequestsByListingId: Map<string, ExchangeRequest>
  loading: boolean
  onPublishListing: (input: ListingFormInput) => Promise<void>
  onDeleteListing: (listingId: string) => Promise<void>
  onToggleBookmark: (listingId: string) => Promise<void>
  onSendRequest: (
    listing: ExchangeListing,
    teachSkill: string,
    learnSkill: string,
    note: string,
  ) => Promise<void>
  onViewProfile: (uid: string) => void
  onReportListing: (listing: ExchangeListing) => void
}

export function ExploreExchangesView({
  currentUid,
  defaultTeach,
  defaultLearn,
  defaultLevel,
  defaultFormat,
  defaultAvailability,
  listings,
  bookmarkedIds,
  sentRequestsByListingId,
  loading,
  onPublishListing,
  onDeleteListing,
  onToggleBookmark,
  onSendRequest,
  onViewProfile,
  onReportListing,
}: ExploreExchangesViewProps) {
  const [showPublish, setShowPublish] = useState(false)
  const [teachInput, setTeachInput] = useState(defaultTeach)
  const [learnInput, setLearnInput] = useState(defaultLearn)
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState<SkillCategory>('Technology')
  const [level, setLevel] = useState<ExperienceLevel>(defaultLevel)
  const [format, setFormat] = useState<LearningFormat>(defaultFormat)
  const [availability, setAvailability] = useState(defaultAvailability)

  const [search, setSearch] = useState('')
  const [filterCategory, setFilterCategory] = useState<FilterCategory>('All')
  const [filterLevel, setFilterLevel] = useState<'All' | ExperienceLevel>('All')
  const [filterFormat, setFilterFormat] = useState<'All' | LearningFormat>('All')

  const [requestingId, setRequestingId] = useState<string | null>(null)
  const [requestNote, setRequestNote] = useState('')
  const [actionError, setActionError] = useState<string | null>(null)
  const [actionSuccess, setActionSuccess] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const filteredListings = useMemo(() => {
    const q = search.trim().toLowerCase()
    return listings.filter((listing) => {
      if (filterCategory !== 'All' && listing.category !== filterCategory) return false
      if (filterLevel !== 'All' && listing.experienceLevel !== filterLevel) return false
      if (filterFormat !== 'All' && listing.learningFormat !== filterFormat) return false
      if (!q) return true

      return (
        listing.ownerName.toLowerCase().includes(q) ||
        listing.description.toLowerCase().includes(q) ||
        listing.teachSkills.some((s) => s.toLowerCase().includes(q)) ||
        listing.learnSkills.some((s) => s.toLowerCase().includes(q))
      )
    })
  }, [listings, search, filterCategory, filterLevel, filterFormat])

  const handlePublish = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setActionError(null)
    setActionSuccess(null)

    const teachSkills = parseCommaSeparatedSkills(teachInput)
    const learnSkills = parseCommaSeparatedSkills(learnInput)

    if (teachSkills.length === 0 || learnSkills.length === 0) {
      setActionError('Please enter at least one skill you can teach and one you want to learn.')
      return
    }
    if (description.trim().length < 10) {
      setActionError('Please write a short description of at least 10 characters.')
      return
    }
    if (availability.trim().length < 2) {
      setActionError('Please include your availability (e.g., Weekends).')
      return
    }

    setBusy(true)
    try {
      await onPublishListing({
        teachSkills,
        learnSkills,
        description,
        category,
        experienceLevel: level,
        learningFormat: format,
        availability,
      })
      setDescription('')
      setShowPublish(false)
      setActionSuccess('Your exchange listing is now published.')
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Could not publish listing.')
    } finally {
      setBusy(false)
    }
  }

  const handleSend = async (listing: ExchangeListing) => {
    setActionError(null)
    setActionSuccess(null)
    setBusy(true)
    try {
      const offered = listing.learnSkills[0] ?? 'Custom Skill'
      const wanted = listing.teachSkills[0] ?? 'Custom Skill'
      await onSendRequest(listing, offered, wanted, requestNote)
      setRequestingId(null)
      setRequestNote('')
      setActionSuccess(`Exchange request sent to ${listing.ownerName}.`)
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Could not send request.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Explore Exchanges
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Browse real listings published by students or share an exchange opportunity.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowPublish((prev) => !prev)}
          className="btn-primary self-start px-5 py-2.5 text-sm sm:self-auto"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          {showPublish ? 'Close Form' : 'Publish Exchange'}
        </button>
      </div>

      {actionError ? (
        <p className="flex items-start gap-2 rounded-2xl border border-rose-400/25 bg-rose-500/10 px-4 py-3 text-xs text-rose-200">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{actionError}</span>
        </p>
      ) : null}

      {actionSuccess ? (
        <p className="flex items-center gap-2 rounded-2xl border border-emerald-400/25 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-200">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{actionSuccess}</span>
        </p>
      ) : null}

      {/* Publish new listing panel */}
      {showPublish ? (
        <form
          onSubmit={handlePublish}
          className="glass-panel-strong space-y-4 rounded-[2rem] border-violet-400/25 p-6 sm:p-8"
        >
          <h3 className="font-display text-xl font-bold text-white">
            Publish an Exchange Listing
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="list-teach" className="mb-1.5 block text-xs font-medium text-slate-200">
                Skills I can teach (comma-separated) *
              </label>
              <input
                id="list-teach"
                type="text"
                value={teachInput}
                onChange={(e) => setTeachInput(e.target.value)}
                placeholder="e.g., Python Programming"
                className="w-full rounded-2xl border border-white/[0.1] bg-[#07090f]/85 px-4 py-2.5 text-sm text-white placeholder:text-slate-500"
              />
            </div>
            <div>
              <label htmlFor="list-learn" className="mb-1.5 block text-xs font-medium text-slate-200">
                Skills I want to learn (comma-separated) *
              </label>
              <input
                id="list-learn"
                type="text"
                value={learnInput}
                onChange={(e) => setLearnInput(e.target.value)}
                placeholder="e.g., UI/UX Design"
                className="w-full rounded-2xl border border-white/[0.1] bg-[#07090f]/85 px-4 py-2.5 text-sm text-white placeholder:text-slate-500"
              />
            </div>
          </div>

          <div>
            <label htmlFor="list-description" className="mb-1.5 block text-xs font-medium text-slate-200">
              Short description *
            </label>
            <textarea
              id="list-description"
              rows={3}
              maxLength={500}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Explain what you'd like to swap and how you prefer to collaborate."
              className="w-full resize-none rounded-2xl border border-white/[0.1] bg-[#07090f]/85 px-4 py-2.5 text-sm text-white placeholder:text-slate-500"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label htmlFor="list-category" className="mb-1.5 block text-xs font-medium text-slate-200">
                Category
              </label>
              <select
                id="list-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as SkillCategory)}
                className="w-full rounded-2xl border border-white/[0.1] bg-[#07090f] px-3 py-2.5 text-sm text-white"
              >
                {SKILL_CATEGORIES.filter((c): c is SkillCategory => c !== 'All').map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="list-level" className="mb-1.5 block text-xs font-medium text-slate-200">
                Experience level
              </label>
              <select
                id="list-level"
                value={level}
                onChange={(e) => setLevel(e.target.value as ExperienceLevel)}
                className="w-full rounded-2xl border border-white/[0.1] bg-[#07090f] px-3 py-2.5 text-sm text-white"
              >
                {EXPERIENCE_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="list-format" className="mb-1.5 block text-xs font-medium text-slate-200">
                Learning format
              </label>
              <select
                id="list-format"
                value={format}
                onChange={(e) => setFormat(e.target.value as LearningFormat)}
                className="w-full rounded-2xl border border-white/[0.1] bg-[#07090f] px-3 py-2.5 text-sm text-white"
              >
                {LEARNING_FORMATS.map((fmt) => (
                  <option key={fmt} value={fmt}>
                    {fmt}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="list-availability" className="mb-1.5 block text-xs font-medium text-slate-200">
                Availability *
              </label>
              <input
                id="list-availability"
                type="text"
                maxLength={120}
                value={availability}
                onChange={(e) => setAvailability(e.target.value)}
                placeholder="e.g., Weekends"
                className="w-full rounded-2xl border border-white/[0.1] bg-[#07090f]/85 px-3 py-2.5 text-sm text-white placeholder:text-slate-500"
              />
            </div>
          </div>

          <button type="submit" disabled={busy} className="btn-primary px-6 py-2.5 text-sm disabled:opacity-50">
            <Send className="h-4 w-4" aria-hidden="true" />
            {busy ? 'Publishing...' : 'Publish Listing'}
          </button>
        </form>
      ) : null}

      {/* Filter bar */}
      <div className="glass-panel grid grid-cols-1 gap-3 rounded-3xl p-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search skill or student..."
            aria-label="Search exchange listings"
            className="w-full rounded-2xl border border-white/[0.1] bg-[#07090f]/85 py-2.5 pl-10 pr-3 text-sm text-white placeholder:text-slate-500"
          />
        </div>
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value as FilterCategory)}
          aria-label="Filter by category"
          className="rounded-2xl border border-white/[0.1] bg-[#07090f] px-3 py-2.5 text-sm text-white"
        >
          {SKILL_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              Category: {c}
            </option>
          ))}
        </select>
        <select
          value={filterLevel}
          onChange={(e) => setFilterLevel(e.target.value as 'All' | ExperienceLevel)}
          aria-label="Filter by experience level"
          className="rounded-2xl border border-white/[0.1] bg-[#07090f] px-3 py-2.5 text-sm text-white"
        >
          <option value="All">Level: All</option>
          {EXPERIENCE_LEVELS.map((l) => (
            <option key={l} value={l}>
              Level: {l}
            </option>
          ))}
        </select>
        <select
          value={filterFormat}
          onChange={(e) => setFilterFormat(e.target.value as 'All' | LearningFormat)}
          aria-label="Filter by learning format"
          className="rounded-2xl border border-white/[0.1] bg-[#07090f] px-3 py-2.5 text-sm text-white"
        >
          <option value="All">Format: All</option>
          {LEARNING_FORMATS.map((f) => (
            <option key={f} value={f}>
              Format: {f}
            </option>
          ))}
        </select>
      </div>

      {/* Listings */}
      {loading ? (
        <div className="glass-panel rounded-3xl p-10 text-center text-sm text-slate-400">
          Loading published listings from Firestore...
        </div>
      ) : filteredListings.length === 0 ? (
        <div className="glass-panel rounded-3xl p-12 text-center">
          <p className="font-display text-xl font-bold text-white">No listings found</p>
          <p className="mt-2 text-sm text-slate-400">
            No real student listings match your current filters yet. Publish the first listing to kick off exchanges.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredListings.map((listing) => {
            const isOwn = listing.ownerId === currentUid
            const isSaved = bookmarkedIds.has(listing.id)
            const existingRequest = sentRequestsByListingId.get(listing.id)

            return (
              <article
                key={listing.id}
                className="glass-panel flex flex-col justify-between rounded-3xl p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-display text-lg font-bold text-white">
                        {listing.ownerName}
                      </p>
                      <div className="mt-1 flex flex-wrap items-center gap-2.5 text-xs text-slate-400">
                        <span className="inline-flex items-center gap-1">
                          <Signal className="h-3 w-3 text-violet-300" aria-hidden="true" />
                          {listing.experienceLevel}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          {listing.learningFormat === 'Online' ? (
                            <Monitor className="h-3 w-3 text-sky-300" aria-hidden="true" />
                          ) : (
                            <MapPin className="h-3 w-3 text-emerald-300" aria-hidden="true" />
                          )}
                          {listing.learningFormat}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <CalendarClock className="h-3 w-3 text-amber-300" aria-hidden="true" />
                          {listing.availability}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => void onToggleBookmark(listing.id)}
                        aria-label={isSaved ? 'Remove bookmark' : 'Save opportunity'}
                        aria-pressed={isSaved}
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-xl border transition-colors ${
                          isSaved
                            ? 'border-violet-400/45 bg-violet-500/20 text-violet-200'
                            : 'border-white/[0.1] bg-white/[0.04] text-slate-400 hover:text-white'
                        }`}
                      >
                        <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      {!isOwn ? (
                        <button
                          type="button"
                          onClick={() => onReportListing(listing)}
                          aria-label={`Report listing by ${listing.ownerName}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-400 transition-colors hover:border-rose-400/35 hover:text-rose-300"
                        >
                          <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => void onDeleteListing(listing.id)}
                          aria-label="Delete your listing"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-400 transition-colors hover:border-rose-400/35 hover:text-rose-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {listing.description}
                  </p>

                  <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <div className="rounded-2xl border border-sky-400/20 bg-sky-500/[0.06] p-3">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-sky-300">
                        Teaches
                      </p>
                      <p className="mt-1 text-xs font-medium text-white">
                        {listing.teachSkills.join(', ')}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-violet-400/20 bg-violet-500/[0.06] p-3">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-violet-300">
                        Wants to Learn
                      </p>
                      <p className="mt-1 text-xs font-medium text-white">
                        {listing.learnSkills.join(', ')}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 border-t border-white/[0.08] pt-4">
                  {requestingId === listing.id ? (
                    <div className="space-y-2.5">
                      <textarea
                        rows={2}
                        maxLength={300}
                        value={requestNote}
                        onChange={(e) => setRequestNote(e.target.value)}
                        placeholder="Optional short note on what you'd like to swap..."
                        className="w-full resize-none rounded-xl border border-white/[0.1] bg-[#07090f]/85 px-3 py-2 text-xs text-white placeholder:text-slate-500"
                      />
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setRequestingId(null)}
                          className="btn-secondary px-3.5 py-1.5 text-xs"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => void handleSend(listing)}
                          className="btn-primary px-4 py-1.5 text-xs disabled:opacity-50"
                        >
                          Confirm Request
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onViewProfile(listing.ownerId)}
                        className="btn-secondary px-4 py-2 text-xs"
                      >
                        <User className="h-3.5 w-3.5" aria-hidden="true" />
                        View Profile
                      </button>

                      {isOwn ? (
                        <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-400">
                          Your listing
                        </span>
                      ) : existingRequest ? (
                        <span className="rounded-full border border-sky-400/25 bg-sky-500/10 px-3 py-1.5 text-xs font-medium capitalize text-sky-200">
                          Request: {existingRequest.status}
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setRequestingId(listing.id)
                            setRequestNote('')
                          }}
                          className="btn-primary px-4 py-2 text-xs"
                        >
                          <Send className="h-3.5 w-3.5" aria-hidden="true" />
                          Send Exchange Request
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
