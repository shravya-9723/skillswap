import { useState } from 'react'
import { ArrowLeftRight, Calendar, Inbox, Trash2 } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import type { SkillExchange } from '../types/exchange'
import { formatExchangeDate } from '../utils/exchangeValidation'

interface SubmittedExchangesProps {
  exchanges: readonly SkillExchange[]
  onRemove: (id: string) => void
  onClearAll: () => void
}

export function SubmittedExchanges({
  exchanges,
  onRemove,
  onClearAll,
}: SubmittedExchangesProps) {
  const [confirmingClear, setConfirmingClear] = useState(false)

  const handleConfirmClear = () => {
    onClearAll()
    setConfirmingClear(false)
  }

  return (
    <div className="mt-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="font-display text-2xl font-bold tracking-tight text-white">
            Your Submitted Exchanges
          </h3>
          <p className="mt-1 text-sm text-slate-400">
            Saved locally in this browser. Entries are not uploaded to a server or shared with other users.
          </p>
        </div>

        {exchanges.length > 0 ? (
          <div className="flex flex-wrap items-center gap-2">
            {confirmingClear ? (
              <div
                role="group"
                aria-label="Confirm clearing all saved exchanges"
                className="inline-flex flex-wrap items-center gap-2 rounded-full border border-rose-400/30 bg-rose-500/10 px-3 py-1.5"
              >
                <span className="text-xs font-medium text-rose-200">
                  Clear all {exchanges.length} saved?
                </span>
                <button
                  type="button"
                  onClick={handleConfirmClear}
                  className="rounded-full bg-rose-500/90 px-3 py-1 text-xs font-semibold text-white transition-colors hover:bg-rose-500"
                >
                  Confirm clear
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingClear(false)}
                  className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/12"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmingClear(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.04] px-4 py-2 text-xs font-semibold text-slate-300 transition-colors hover:border-rose-400/35 hover:bg-rose-500/12 hover:text-rose-200"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Clear All
              </button>
            )}
          </div>
        ) : null}
      </div>

      {exchanges.length === 0 ? (
        <div className="glass-panel mt-6 flex flex-col items-center rounded-3xl px-6 py-12 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.1] bg-white/[0.04] text-slate-400">
            <Inbox className="h-6 w-6" aria-hidden="true" />
          </span>
          <p className="font-display mt-4 text-lg font-semibold text-white">
            No saved exchanges yet
          </p>
          <p className="mt-1.5 max-w-md text-sm text-slate-400">
            Fill out the form above to preview and save your first skill exchange locally in this browser.
          </p>
        </div>
      ) : (
        <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {exchanges.map((entry) => (
              <motion.li
                key={entry.id}
                layout
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="glass-panel flex flex-col justify-between rounded-3xl p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-display truncate text-base font-bold text-white">
                        {entry.fullName}
                      </p>
                      <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-slate-400">
                        <Calendar className="h-3 w-3 shrink-0" aria-hidden="true" />
                        <span>{formatExchangeDate(entry.createdAt)}</span>
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemove(entry.id)}
                      aria-label={`Remove exchange for ${entry.fullName}: ${entry.teachSkill} and ${entry.learnSkill}`}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-slate-400 transition-colors hover:border-rose-400/35 hover:bg-rose-500/12 hover:text-rose-200"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-4 space-y-2 rounded-2xl border border-white/[0.07] bg-[#07090f]/70 p-3.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold uppercase tracking-wider text-sky-300">
                        Teach
                      </span>
                      <span className="truncate font-medium text-slate-100">
                        {entry.teachSkill}
                      </span>
                    </div>

                    <div className="flex items-center justify-center text-slate-500" aria-hidden="true">
                      <ArrowLeftRight className="h-3 w-3 rotate-90" />
                    </div>

                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold uppercase tracking-wider text-violet-300">
                        Learn
                      </span>
                      <span className="truncate font-medium text-slate-100">
                        {entry.learnSkill}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
    </div>
  )
}
