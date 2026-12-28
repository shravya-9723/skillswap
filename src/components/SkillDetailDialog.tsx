import { useEffect, useId, useRef } from 'react'
import {
  BookOpen,
  CheckCircle2,
  FolderGit2,
  GraduationCap,
  Layers,
  Signal,
  Users,
  X,
} from 'lucide-react'
import { SKILLS, type Skill } from '../data/skills'
import type { ExchangeFieldTarget } from '../types/exchange'
import { SkillIcon } from './SkillIcon'

interface SkillDetailDialogProps {
  skill: Skill | null
  onClose: () => void
  onPrefillExchange: (skillName: string, target: ExchangeFieldTarget) => void
  onSelectPairing: (skillName: string) => void
}

const DIFFICULTY_STYLES: Record<Skill['difficulty'], string> = {
  Beginner: 'border-emerald-400/30 bg-emerald-500/12 text-emerald-200',
  Intermediate: 'border-amber-400/30 bg-amber-500/12 text-amber-200',
  Advanced: 'border-rose-400/30 bg-rose-500/12 text-rose-200',
}

export function SkillDetailDialog({
  skill,
  onClose,
  onPrefillExchange,
  onSelectPairing,
}: SkillDetailDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (skill && !dialog.open) {
      dialog.showModal()
      dialog.scrollTop = 0
    } else if (!skill && dialog.open) {
      dialog.close()
    }
  }, [skill])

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

  // Light-dismiss fallback for browsers without <dialog closedby="any">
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

  const handlePrefill = (target: ExchangeFieldTarget) => {
    if (!skill) return
    const selectedName = skill.name
    dialogRef.current?.close()
    onPrefillExchange(selectedName, target)
  }

  const relatedSkillObjects = skill
    ? skill.greatPairings
        .map((name) => SKILLS.find((s) => s.name.toLowerCase() === name.toLowerCase()))
        .filter((item): item is Skill => item !== undefined)
    : []

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby={titleId}
      className="skill-dialog skill-dialog-wide rounded-3xl"
    >
      {skill ? (
        <div className="glass-panel-strong relative overflow-hidden rounded-3xl p-6 sm:p-8">
          <div
            className={`pointer-events-none absolute -top-20 left-8 right-8 h-40 rounded-full bg-gradient-to-r opacity-40 blur-3xl ${skill.accent.iconBg}`}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
            aria-hidden="true"
          />

          {/* Header */}
          <div className="relative flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <span
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border bg-gradient-to-br shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] ${skill.accent.iconBg} ${skill.accent.ring} ${skill.accent.iconColor}`}
              >
                <SkillIcon name={skill.icon} className="h-7 w-7" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex rounded-full border px-3 py-0.5 text-xs font-medium ${skill.accent.badge}`}
                  >
                    {skill.category}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-3 py-0.5 text-xs font-medium ${DIFFICULTY_STYLES[skill.difficulty]}`}
                  >
                    <Signal className="h-3 w-3" aria-hidden="true" />
                    {skill.difficulty}
                  </span>
                </div>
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

          {/* Overview */}
          <section className="relative mt-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
              Overview
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-200 sm:text-base">
              {skill.overview}
            </p>
          </section>

          {/* What You'll Learn & Practical Abilities */}
          <div className="relative mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <section className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-violet-200">
                <BookOpen className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
                What you&apos;ll learn
              </div>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
                {skill.topics.map((topic) => (
                  <li key={topic} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400"
                      aria-hidden="true"
                    />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-200">
                <CheckCircle2 className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                Practical abilities
              </div>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
                {skill.practicalAbilities.map((ability) => (
                  <li key={ability} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                      aria-hidden="true"
                    />
                    <span>{ability}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Project Ideas */}
          <section className="relative mt-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">
              <FolderGit2 className="h-3.5 w-3.5 text-fuchsia-300" aria-hidden="true" />
              Beginner-friendly project ideas
            </div>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {skill.projectIdeas.map((project) => (
                <div
                  key={project.title}
                  className="rounded-2xl border border-white/[0.08] bg-[#07090f]/65 p-4"
                >
                  <h3 className="font-display text-sm font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    {project.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Who Should Learn + Difficulty + Format */}
          <div className="relative mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <section className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                <Users className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                Who should learn it
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                {skill.whoShouldLearn}
              </p>
            </section>

            <section className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                <Layers className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                Difficulty &amp; Format
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                <span className="font-semibold text-white">{skill.difficulty}</span> level ·{' '}
                {skill.format}
              </p>
            </section>
          </div>

          {/* Related Skills (clickable!) */}
          <section className="relative mt-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
              Related skills (click to explore)
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {relatedSkillObjects.map((related) => (
                <button
                  key={related.id}
                  type="button"
                  onClick={() => onSelectPairing(related.name)}
                  className="flex items-center gap-2.5 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5 text-left transition-colors hover:border-violet-400/45 hover:bg-violet-500/12"
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br ${related.accent.iconBg} ${related.accent.ring} ${related.accent.iconColor}`}
                  >
                    <SkillIcon name={related.icon} className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-xs font-semibold text-white">
                      {related.name}
                    </span>
                    <span className="block text-[10px] text-slate-400">
                      {related.category}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Action Footer */}
          <div className="relative mt-6 flex flex-col gap-3 border-t border-white/[0.08] pt-5 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={handleCloseButton}
              className="order-3 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:border-white/20 hover:bg-white/[0.08] hover:text-white sm:order-1"
            >
              Close preview
            </button>

            <div className="order-1 flex flex-col gap-2.5 sm:order-2 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => handlePrefill('teach')}
                className="btn-secondary px-5 py-2.5 text-sm whitespace-nowrap"
              >
                <GraduationCap className="h-4 w-4 text-sky-300" aria-hidden="true" />
                I Can Teach This
              </button>
              <button
                type="button"
                onClick={() => handlePrefill('learn')}
                className="btn-primary px-5 py-2.5 text-sm whitespace-nowrap"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Learn This Skill
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  )
}
