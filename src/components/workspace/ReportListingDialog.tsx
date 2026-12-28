import { useEffect, useId, useRef, useState } from 'react'
import { AlertCircle, CheckCircle2, Flag, X } from 'lucide-react'
import { REPORT_REASONS, type ExchangeListing, type ReportReason } from '../../types/platform'

interface ReportListingDialogProps {
  listing: ExchangeListing | null
  onClose: () => void
  onSubmitReport: (reason: ReportReason, explanation: string) => Promise<void>
}

export function ReportListingDialog({
  listing,
  onClose,
  onSubmitReport,
}: ReportListingDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  const [reason, setReason] = useState<ReportReason>(REPORT_REASONS[0])
  const [explanation, setExplanation] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (listing && !dialog.open) {
      dialog.showModal()
    } else if (!listing && dialog.open) {
      dialog.close()
    }
  }, [listing])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleClose = () => {
      dialog.returnValue = ''
      setError(null)
      setSubmitted(false)
      setExplanation('')
      setReason(REPORT_REASONS[0])
      onClose()
    }

    dialog.addEventListener('close', handleClose)
    return () => dialog.removeEventListener('close', handleClose)
  }, [onClose])

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitting(true)
    setError(null)
    try {
      await onSubmitReport(reason, explanation)
      setSubmitted(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not submit report.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby={titleId}
      className="skill-dialog rounded-3xl"
    >
      {listing ? (
        <div className="glass-panel-strong rounded-3xl p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-rose-400/25 bg-rose-500/12 text-rose-300">
                <Flag className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <div>
                <h1 id={titleId} className="font-display text-xl font-bold text-white">
                  Report Listing
                </h1>
                <p className="text-xs text-slate-400">
                  Listing by {listing.ownerName}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close report dialog"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05] text-slate-300 hover:bg-white/12 hover:text-white"
            >
              <X className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
          </div>

          {submitted ? (
            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3 rounded-2xl border border-emerald-400/25 bg-emerald-500/10 p-4 text-sm text-emerald-200">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">Report submitted privately</p>
                  <p className="mt-1 text-xs">
                    Thank you. Reports are stored privately and cannot be viewed by other users.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="btn-secondary w-full py-2.5 text-sm"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label htmlFor="report-reason" className="mb-1.5 block text-xs font-medium text-slate-200">
                  Reason
                </label>
                <select
                  id="report-reason"
                  value={reason}
                  onChange={(e) => setReason(e.target.value as ReportReason)}
                  className="w-full rounded-2xl border border-white/[0.1] bg-[#07090f] px-4 py-2.5 text-sm text-white"
                >
                  {REPORT_REASONS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="report-explanation" className="mb-1.5 block text-xs font-medium text-slate-200">
                  Optional explanation
                </label>
                <textarea
                  id="report-explanation"
                  rows={3}
                  maxLength={500}
                  value={explanation}
                  onChange={(e) => setExplanation(e.target.value)}
                  placeholder="Share brief context (optional, max 500 characters)"
                  className="w-full resize-none rounded-2xl border border-white/[0.1] bg-[#07090f]/85 px-4 py-2.5 text-sm text-white placeholder:text-slate-500"
                />
              </div>

              {error ? (
                <p className="flex items-start gap-2 rounded-xl border border-rose-400/25 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </p>
              ) : null}

              <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => dialogRef.current?.close()}
                  className="btn-secondary px-5 py-2.5 text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-rose-600/90 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-rose-500 disabled:opacity-50"
                >
                  <Flag className="h-4 w-4" aria-hidden="true" />
                  {submitting ? 'Submitting...' : 'Submit Report'}
                </button>
              </div>
            </form>
          )}
        </div>
      ) : null}
    </dialog>
  )
}
