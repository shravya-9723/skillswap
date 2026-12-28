import { ArrowLeftRight, BookOpen, CheckCircle2, GraduationCap, User } from 'lucide-react'
import { SKILLS, type Skill } from '../data/skills'
import type { ExchangeFormValues } from '../types/exchange'
import { SkillIcon } from './SkillIcon'

interface ExchangePreviewCardProps {
  values: ExchangeFormValues
  isComplementaryMatch: boolean
}

function matchCatalogSkill(input: string): Skill | undefined {
  const normalized = input.trim().toLowerCase()
  if (!normalized) return undefined
  return SKILLS.find((skill) => skill.name.toLowerCase() === normalized)
}

export function ExchangePreviewCard({
  values,
  isComplementaryMatch,
}: ExchangePreviewCardProps) {
  const displayName = values.fullName.trim()
  const displayTeach = values.teachSkill.trim()
  const displayLearn = values.learnSkill.trim()

  const teachMatch = matchCatalogSkill(displayTeach)
  const learnMatch = matchCatalogSkill(displayLearn)

  const hasAnyContent = Boolean(displayName || displayTeach || displayLearn)

  return (
    <aside
      aria-label="Live skill exchange preview"
      className="glass-panel-strong relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] p-6 sm:p-8"
    >
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-sky-500/14 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-16 -left-16 h-44 w-44 rounded-full bg-violet-600/16 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full border border-white/[0.12] bg-white/[0.05] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-200">
            Live Exchange Preview
          </span>
          <ArrowLeftRight className="h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
        </div>

        {/* Name row */}
        <div className="mt-6 flex items-center gap-3.5 border-b border-white/[0.08] pb-5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/12 bg-gradient-to-br from-violet-500/25 to-sky-500/20 text-violet-200">
            <User className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
              Student Name
            </p>
            <p
              className={`font-display truncate text-lg font-bold ${
                displayName ? 'text-white' : 'text-slate-500'
              }`}
            >
              {displayName || 'Your name'}
            </p>
          </div>
        </div>

        {/* Teach -> Learn direction */}
        <div className="mt-5 space-y-3">
          <div className="flex items-center gap-3.5 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
            <span
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br ${
                teachMatch
                  ? `${teachMatch.accent.iconBg} ${teachMatch.accent.ring} ${teachMatch.accent.iconColor}`
                  : 'border-sky-400/25 from-sky-500/22 to-indigo-500/18 text-sky-300'
              }`}
            >
              {teachMatch ? (
                <SkillIcon name={teachMatch.icon} className="h-5 w-5" />
              ) : (
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              )}
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-300">
                You Teach
              </p>
              <p
                className={`font-display truncate text-base font-semibold ${
                  displayTeach ? 'text-white' : 'text-slate-500'
                }`}
              >
                {displayTeach || 'Skill you can teach'}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 py-0.5 text-[11px] font-medium uppercase tracking-wider text-slate-400">
            <span className="h-px w-8 bg-white/10" aria-hidden="true" />
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-violet-300/25 bg-violet-500/15 text-violet-200">
              <ArrowLeftRight className="h-3.5 w-3.5 rotate-90" aria-hidden="true" />
            </span>
            <span className="h-px w-8 bg-white/10" aria-hidden="true" />
          </div>

          <div className="flex items-center gap-3.5 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
            <span
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br ${
                learnMatch
                  ? `${learnMatch.accent.iconBg} ${learnMatch.accent.ring} ${learnMatch.accent.iconColor}`
                  : 'border-violet-400/25 from-violet-500/22 to-fuchsia-500/18 text-violet-300'
              }`}
            >
              {learnMatch ? (
                <SkillIcon name={learnMatch.icon} className="h-5 w-5" />
              ) : (
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              )}
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-300">
                You Learn
              </p>
              <p
                className={`font-display truncate text-base font-semibold ${
                  displayLearn ? 'text-white' : 'text-slate-500'
                }`}
              >
                {displayLearn || 'Skill you want to learn'}
              </p>
            </div>
          </div>
        </div>

        {/* Subtle catalog match badge ONLY when known in skills.ts */}
        {isComplementaryMatch ? (
          <div className="mt-5 flex items-center gap-2 rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.09] px-3.5 py-2.5 text-xs font-medium text-emerald-200">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
            <span>Strong complementary match from the SkillSwap catalog.</span>
          </div>
        ) : null}
      </div>

      <p className="relative mt-6 border-t border-white/[0.08] pt-4 text-xs text-slate-400">
        {hasAnyContent
          ? 'Updates live as you edit. Submitting saves this exchange locally in your browser.'
          : 'Start typing in the form to see your skill exchange preview take shape.'}
      </p>
    </aside>
  )
}
