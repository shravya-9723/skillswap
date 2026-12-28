import { BookmarkX, Compass, Send, User } from 'lucide-react'
import type { ExchangeListing } from '../../types/platform'

interface SavedExchangesViewProps {
  listings: readonly ExchangeListing[]
  onRemoveBookmark: (listingId: string) => Promise<void>
  onViewProfile: (uid: string) => void
  onGoToExchanges: () => void
}

export function SavedExchangesView({
  listings,
  onRemoveBookmark,
  onViewProfile,
  onGoToExchanges,
}: SavedExchangesViewProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
          Saved Exchanges
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          Bookmarked opportunities saved privately to your account across sessions.
        </p>
      </div>

      {listings.length === 0 ? (
        <div className="glass-panel rounded-3xl p-12 text-center">
          <p className="font-display text-xl font-bold text-white">No saved exchanges yet</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">
            Tap the bookmark icon on any listing in Explore Exchanges to keep interesting swaps handy.
          </p>
          <button
            type="button"
            onClick={onGoToExchanges}
            className="btn-secondary mt-5 px-6 py-2.5 text-sm"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            Explore Exchanges
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {listings.map((listing) => (
            <article key={listing.id} className="glass-panel flex flex-col justify-between rounded-3xl p-6">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-lg font-bold text-white">
                      {listing.ownerName}
                    </p>
                    <p className="text-xs text-slate-400">
                      {listing.experienceLevel} · {listing.learningFormat} · {listing.availability}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void onRemoveBookmark(listing.id)}
                    aria-label={`Remove saved listing by ${listing.ownerName}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-400 transition-colors hover:border-rose-400/35 hover:text-rose-300"
                  >
                    <BookmarkX className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <p className="mt-3 text-sm text-slate-300">{listing.description}</p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/[0.08] pt-4">
                <button
                  type="button"
                  onClick={() => onViewProfile(listing.ownerId)}
                  className="btn-secondary px-4 py-2 text-xs"
                >
                  <User className="h-3.5 w-3.5" aria-hidden="true" />
                  View Profile
                </button>
                <button
                  type="button"
                  onClick={onGoToExchanges}
                  className="btn-primary px-4 py-2 text-xs"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  Open in Exchanges
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
