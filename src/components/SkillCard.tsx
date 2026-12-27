import { useRef } from 'react'
import { ArrowLeftRight, ArrowUpRight } from 'lucide-react'
import type { Skill } from '../data/skills'
import { SkillIcon } from './SkillIcon'

interface SkillCardProps {
  skill: Skill
  layoutView: 'grid' | 'list'
  onExplore: (skill: Skill) => void
}

export function SkillCard({ skill, layoutView, onExplore }: SkillCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (layoutView === 'list' || event.pointerType !== 'mouse') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const node = cardRef.current
    if (!node) return

    const rect = node.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const px = x / rect.width
    const py = y / rect.height

    const rotateX = (0.5 - py) * 7.5
    const rotateY = (px - 0.5) * 8.5

    node.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(5px)`
    node.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`)
    node.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`)
  }

  const handlePointerLeave = () => {
    const node = cardRef.current
    if (!node) return
    node.style.transform = 'rotateX(0deg) rotateY(0deg) translateZ(0px)'
  }

  if (layoutView === 'list') {
    return (
      <article className="h-full">
        <div
          className={`glass-panel group relative flex flex-col gap-4 rounded-2xl p-4 transition-[border-color,background-color] duration-200 sm:flex-row sm:items-center sm:justify-between sm:p-5 ${skill.accent.glow}`}
        >
          <div className="flex min-w-0 items-start gap-4 sm:items-center">
            <span
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] ${skill.accent.iconBg} ${skill.accent.ring} ${skill.accent.iconColor}`}
            >
              <SkillIcon name={skill.icon} className="h-5 w-5" />
            </span>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-lg font-bold tracking-tight text-white">
                  {skill.name}
                </h3>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap ${skill.accent.badge}`}
                >
                  {skill.category}
                </span>
              </div>
              <p className="mt-1 line-clamp-2 text-sm text-slate-300">
                {skill.description}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center justify-between gap-4 border-t border-white/[0.07] pt-3 sm:border-t-0 sm:pt-0">
            <span className="hidden items-center gap-1.5 text-xs text-slate-400 lg:inline-flex">
              <ArrowLeftRight className="h-3 w-3 text-slate-400" aria-hidden="true" />
              Pairs with {skill.greatPairings[0]}
            </span>

            <button
              type="button"
              onClick={() => onExplore(skill)}
              aria-label={`Explore ${skill.name}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.04] px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-violet-400/45 hover:bg-violet-500/20 hover:text-white"
            >
              <span>Explore</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className="skill-card-wrap h-full">
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={`skill-card-inner glass-panel group relative flex h-full flex-col overflow-hidden rounded-3xl p-6 ${skill.accent.glow}`}
      >
        <div className="relative z-10 flex items-start justify-between gap-4">
          <span
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border bg-gradient-to-br shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] transition-transform duration-300 group-hover:scale-105 ${skill.accent.iconBg} ${skill.accent.ring} ${skill.accent.iconColor}`}
          >
            <SkillIcon name={skill.icon} className="h-6 w-6" />
          </span>

          <span
            className={`rounded-full border px-3 py-1 text-xs font-medium whitespace-nowrap ${skill.accent.badge}`}
          >
            {skill.category}
          </span>
        </div>

        <div className="relative z-10 mt-5 flex-1">
          <h3 className="font-display text-xl font-bold tracking-tight text-white">
            {skill.name}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
            {skill.description}
          </p>

          <p className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-slate-300">
            <ArrowLeftRight className="h-3 w-3 shrink-0 text-slate-400" aria-hidden="true" />
            <span>Pairs with {skill.greatPairings[0]}</span>
          </p>
        </div>

        <div className="relative z-10 mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4">
          <button
            type="button"
            onClick={() => onExplore(skill)}
            aria-label={`Explore ${skill.name}`}
            className="inline-flex w-full items-center justify-between rounded-xl px-1 py-0.5 text-sm font-semibold text-slate-200 transition-colors hover:text-white"
          >
            <span>Explore skill</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.05] text-slate-200 transition-[background-color,border-color,transform] duration-200 group-hover:border-violet-400/45 group-hover:bg-violet-500/22 group-hover:text-white">
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </article>
  )
}
