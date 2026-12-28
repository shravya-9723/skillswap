import { ArrowLeftRight, Compass, Send, User } from 'lucide-react'
import type { ExchangeListing, ExchangeRequest, SkillMatchResult, UserProfile } from '../../types/platform'

interface MatchesViewProps {
  profile: UserProfile | null
  matches: readonly SkillMatchResult[]
  sentRequestsByListingId: Map<string, ExchangeRequest>
  onGoToProfile: () => void
  onGoToExchanges: () => void
  onViewProfile: (uid: string) => void
  onQuickSendRequest: (listing: ExchangeListing) => void
}

export function MatchesView({
  profile,
  matches,
  sentRequestsByListingId,
  onGoToProfile,
  onGoToExchanges,
  onViewProfile,
  onQuickSendRequest,
}: MatchesViewProps) {
  const hasProfileSkills =
    Boolean(profile) &&
    ((profile?.teachSkills.length ?? 0) > 0 || (profile?.learnSkills.length ?? 0) > 0)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
          Match Discovery
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          Deterministic skill matching compares your profile teach/learn lists against active listings in both directions.
        </p>
      </div>

      {!hasProfileSkills ? (
        <div className="glass-panel rounded-3xl p-10 text-center">
          <p className="font-display text-xl font-bold text-white">
            Add skills to your profile first
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">
            List at least one skill you can teach or want to learn so SkillSwap can check real published listings for complementary matches.
          </p>
          <button type="button" onClick={onGoToProfile} className="btn-primary mt-5 px-6 py-2.5 text-sm">
            Edit Profile
          </button>
        </div>
      ) : matches.length === 0 ? (
        <div className="glass-panel rounded-3xl p-10 text-center">
          <p className="font-display text-xl font-bold text-white">
            No compatible matches yet
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">
            No active listings from other students currently overlap with your skills. Browse all exchanges or check back as more students publish.
          </p>
          <button type="button" onClick={onGoToExchanges} className="btn-secondary mt-5 px-6 py-2.5 text-sm">
            <Compass className="h-4 w-4" aria-hidden="true" />
            Explore All Exchanges
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {matches.map((match) => {
            const existing = sentRequestsByListingId.get(match.listing.id)
            return (
              <article
                key={match.listing.id}
                className="glass-panel flex flex-col justify-between rounded-3xl p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-display text-lg font-bold text-white">
                        {match.listing.ownerName}
                      </p>
                      <p className="text-xs text-slate-400">
                        {match.listing.experienceLevel} · {match.listing.learningFormat}
                      </p>
                    </div>
                    <span
                      className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${
                        match.direction === 'mutual'
                          ? 'border-emerald-400/30 bg-emerald-500/12 text-emerald-200'
                          : 'border-sky-400/30 bg-sky-500/12 text-sky-200'
                      }`}
                    >
                      {match.direction === 'mutual' ? 'Mutual Match' : 'Skill Overlap'}
                    </span>
                  </div>

                  <p className="mt-4 flex items-start gap-2 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3 text-xs leading-relaxed text-slate-200">
                    <ArrowLeftRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-300" aria-hidden="true" />
                    <span>{match.reason}</span>
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-4">
                  <button
                    type="button"
                    onClick={() => onViewProfile(match.listing.ownerId)}
                    className="btn-secondary px-4 py-2 text-xs"
                  >
                    <User className="h-3.5 w-3.5" aria-hidden="true" />
                    View Profile
                  </button>

                  {existing ? (
                    <span className="rounded-full border border-sky-400/25 bg-sky-500/10 px-3 py-1.5 text-xs font-medium capitalize text-sky-200">
                      Request: {existing.status}
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onQuickSendRequest(match.listing)}
                      className="btn-primary px-4 py-2 text-xs"
                    >
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      View &amp; Request
                    </button>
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
