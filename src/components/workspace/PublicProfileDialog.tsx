import { useEffect, useId, useRef } from 'react'
import { CalendarClock, MapPin, Monitor, Signal, User, X } from 'lucide-react'
import type { UserProfile } from '../../types/platform'

interface PublicProfileDialogProps {
  profile: UserProfile | null
  loading: boolean
  error: string | null
  onClose: () => void
}

export function PublicProfileDialog({
  profile,
  loading,
  error,
  onClose,
}: PublicProfileDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const isOpen = Boolean(profile || loading || error)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen && !dialog.open) {
      dialog.showModal()
    } else if (!isOpen && dialog.open) {
      dialog.close()
    }
  }, [isOpen])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleClose = () => {
      dialog.returnValue = ''
      onClose()
    }
    dialog.addEventListener('close', handleClose)
    return () => dialog.removeEventListener('close', handleClose)
  }, [onClose])

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby={titleId}
      className="skill-dialog rounded-3xl"
    >
      <div className="glass-panel-strong relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h1 id={titleId} className="font-display text-xl font-bold text-white">
            Student Profile
          </h1>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close student profile"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05] text-slate-300 transition-colors hover:bg-white/12 hover:text-white"
          >
            <X className="h-4.5 w-4.5" aria-hidden="true" />
          </button>
        </div>

        {loading ? (
          <p className="mt-6 text-sm text-slate-400">Loading student profile...</p>
        ) : error ? (
          <p className="mt-6 rounded-2xl border border-rose-400/25 bg-rose-500/10 p-4 text-sm text-rose-200">
            {error}
          </p>
        ) : profile ? (
          <div className="mt-5 space-y-5">
            <div className="flex items-center gap-4">
              {profile.photoUrl ? (
                <img
                  src={profile.photoUrl}
                  alt={`${profile.displayName}'s profile picture`}
                  className="h-14 w-14 rounded-2xl border border-white/15 object-cover"
                />
              ) : (
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/12 bg-gradient-to-br from-violet-500/25 to-sky-500/20 text-violet-200">
                  <User className="h-6 w-6" aria-hidden="true" />
                </span>
              )}
              <div>
                <h2 className="font-display text-2xl font-bold text-white">
                  {profile.displayName}
                </h2>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1">
                    <Signal className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
                    {profile.experienceLevel}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    {profile.learningFormat === 'Online' ? (
                      <Monitor className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                    ) : (
                      <MapPin className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                    )}
                    {profile.learningFormat}
                  </span>
                  {profile.availability ? (
                    <span className="inline-flex items-center gap-1">
                      <CalendarClock className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                      {profile.availability}
                    </span>
                  ) : null}
                </div>
              </div>
            </div>

            {profile.bio ? (
              <p className="text-sm leading-relaxed text-slate-300">{profile.bio}</p>
            ) : null}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                  Can Teach
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {profile.teachSkills.length > 0 ? (
                    profile.teachSkills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-sky-400/25 bg-sky-500/12 px-2.5 py-0.5 text-xs text-sky-200"
                      >
                        {skill}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-slate-500">Not listed yet</span>
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-violet-300">
                  Wants to Learn
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {profile.learnSkills.length > 0 ? (
                    profile.learnSkills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-violet-400/25 bg-violet-500/12 px-2.5 py-0.5 text-xs text-violet-200"
                      >
                        {skill}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-slate-500">Not listed yet</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </dialog>
  )
}
