import { AlertTriangle, ArrowDown, KeyRound } from 'lucide-react'

interface FirebaseNoticeProps {
  onJumpToLocalDrafts?: () => void
}

export function FirebaseNotice({ onJumpToLocalDrafts }: FirebaseNoticeProps) {
  return (
    <div className="glass-panel-strong rounded-[2rem] border-amber-400/25 p-6 sm:p-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-amber-400/30 bg-amber-500/12 text-amber-300">
          <AlertTriangle className="h-6 w-6" aria-hidden="true" />
        </span>

        <div className="min-w-0 flex-1">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/25 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-200">
            <KeyRound className="h-3 w-3" aria-hidden="true" />
            Local Mode · Firebase Not Configured
          </div>

          <h2 className="font-display mt-3 text-xl font-bold text-white sm:text-2xl">
            Connect Firebase to unlock multi-user exchanges
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
            Authentication, student profiles, live exchange listings, matching, requests, bookmarks,
            learning goals, and reports require your own Firebase Authentication and Cloud Firestore
            credentials. No fake users, sample listings, or mock statistics are shown here.
          </p>

          <div className="mt-4 rounded-2xl border border-white/[0.08] bg-[#07090f]/75 p-4 text-xs leading-relaxed text-slate-300">
            <p className="font-semibold text-white">Setup steps:</p>
            <ol className="mt-2 list-inside list-decimal space-y-1 text-slate-300">
              <li>
                Copy <code className="rounded bg-white/10 px-1.5 py-0.5 text-violet-200">.env.example</code>{' '}
                to <code className="rounded bg-white/10 px-1.5 py-0.5 text-violet-200">.env</code> and fill in your{' '}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-sky-200">VITE_FIREBASE_*</code> values.
              </li>
              <li>Enable Email/Password Authentication and Cloud Firestore in Firebase Console.</li>
              <li>
                Deploy <code className="rounded bg-white/10 px-1.5 py-0.5 text-emerald-200">firestore.rules</code>{' '}
                to enforce ownership and request-status permissions.
              </li>
              <li>Restart the Vite dev server or rebuild for production.</li>
            </ol>
          </div>

          {onJumpToLocalDrafts ? (
            <button
              type="button"
              onClick={onJumpToLocalDrafts}
              className="btn-secondary mt-5 px-5 py-2.5 text-sm"
            >
              <ArrowDown className="h-4 w-4 text-violet-300" aria-hidden="true" />
              Use Local Exchange Draft Form Instead
            </button>
          ) : null}
        </div>
      </div>
    </div>
  )
}
