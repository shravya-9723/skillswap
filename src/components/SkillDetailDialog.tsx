import { useEffect, useId, useRef } from 'react'
import { ArrowRight, BookOpen, Layers, X } from 'lucide-react'
import type { Skill } from '../data/skills'
import { SkillIcon } from './SkillIcon'

interface SkillDetailDialogProps {
  skill: Skill | null
  onClose: () => void
  onJumpToJoin: () => void
  onSelectPairing: (skillName: string) => void
}

export function SkillDetailDialog({
  skill,
  onClose,
  onJumpToJoin,
  onSelectPairing,
}: SkillDetailDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  // Open/close native modal dialog safely with showModal()
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (skill && !dialog.open) {
      dialog.showModal()
    } else if (!skill && dialog.open) {
      dialog.close()
    }
  }, [skill])

  // Clear returnValue on close and notify parent state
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

  // Light-dismiss fallback for browsers lacking <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if ('closedBy' in HTMLDialogElement.prototype) return

    const isOutside = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect()
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      )
    }

    let pressedOutside = false
    const onPointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event)
    }
    const onPointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutside(event) && dialog.open) {
        dialog.close()
      }
      pressedOutside = false
    }

    dialog.addEventListener('pointerdown', onPointerDown)
    dialog.addEventListener('pointerup', onPointerUp)
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown)
      dialog.removeEventListener('pointerup', onPointerUp)
    }
  }, [])

  const handleCloseButton = () => {
    dialogRef.current?.close()
  }

  const handleJoinClick = () => {
    dialogRef.current?.close()
    onJumpToJoin()
  }

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby={titleId}
      className="skill-dialog rounded-3xl"
    >
      {skill ? (
        <div className="glass-panel-strong relative overflow-hidden rounded-3xl p-6 sm:p-8">
          {/* Category-tinted ambient top glow band */}
          <div
            className={`pointer-events-none absolute -top-20 left-8 right-8 h-40 rounded-full bg-gradient-to-r opacity-45 blur-3xl ${skill.accent.iconBg}`}
            aria-hidden="true"
          />
          <div
            className={`pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent`}
            aria-hidden="true"
          />

          <div className="relative flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <span
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border bg-gradient-to-br shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] ${skill.accent.iconBg} ${skill.accent.ring} ${skill.accent.iconColor}`}
              >
                <SkillIcon name={skill.icon} className="h-7 w-7" />
              </span>
              <div>
                <span
                  className={`inline-flex rounded-full border px-3 py-0.5 text-xs font-medium ${skill.accent.badge}`}
                >
                  {skill.category}
                </span>
                <h1
                  id={titleId}
                  className="font-display mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
                >
                  {skill.name}
                </h1>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCloseButton}
              autoFocus
              aria-label={`Close ${skill.name} details`}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05] text-slate-200 transition-colors hover:bg-white/12 hover:text-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <p className="relative mt-5 text-sm leading-relaxed text-slate-200 sm:text-base">
            {skill.overview}
          </p>

          <div className="relative mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-violet-200">
                <BookOpen className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
                Typical Exchange Topics
              </div>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                {skill.topics.map((topic) => (
                  <li key={topic} className="flex items-start gap-2">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400"
                      aria-hidden="true"
                    />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-200">
                <Layers className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                Exchange Format
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {skill.format}
              </p>

              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Pairs well with (click to preview)
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {skill.greatPairings.map((pairing) => (
                  <button
                    key={pairing}
                    type="button"
                    onClick={() => onSelectPairing(pairing)}
                    className="rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-1 text-xs font-medium text-slate-200 transition-colors hover:border-violet-400/45 hover:bg-violet-500/20 hover:text-white"
                  >
                    {pairing}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="relative mt-6 flex flex-col-reverse gap-3 border-t border-white/[0.08] pt-5 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={handleCloseButton}
              className="btn-secondary px-5 py-2.5 text-sm"
            >
              Close preview
            </button>
            <button
              type="button"
              onClick={handleJoinClick}
              className="btn-primary px-6 py-2.5 text-sm"
            >
              Ready for Day 2 Submission
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}
    </dialog>
  )
}
