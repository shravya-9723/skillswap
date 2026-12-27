import { useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowLeftRight,
  ArrowRight,
  Compass,
  Layers,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { SKILLS, type Skill } from '../data/skills'
import { SkillIcon } from './SkillIcon'
import { scrollToSection } from '../utils/scroll'

interface HeroProps {
  onSelectCategoryShortcut: (category: 'Technology' | 'Design' | 'Creative' | 'Communication') => void
}

interface SwapPair {
  id: string
  label: string
  teachId: string
  learnId: string
  note: string
}

const SWAP_PAIRS: readonly SwapPair[] = [
  {
    id: 'dev-design',
    label: 'Dev ↔ Design',
    teachId: 'web-development',
    learnId: 'ui-ux-design',
    note: 'Build meets usability',
  },
  {
    id: 'python-writing',
    label: 'Python ↔ Writing',
    teachId: 'python-programming',
    learnId: 'technical-writing',
    note: 'Code meets clarity',
  },
  {
    id: 'video-marketing',
    label: 'Video ↔ Marketing',
    teachId: 'video-editing',
    learnId: 'digital-marketing',
    note: 'Story meets reach',
  },
] as const

function findSkill(id: string): Skill {
  return SKILLS.find((s) => s.id === id) ?? SKILLS[0]
}

export function Hero({ onSelectCategoryShortcut }: HeroProps) {
  const stageRef = useRef<HTMLDivElement>(null)
  const [motionPaused, setMotionPaused] = useState(false)
  const [activePairId, setActivePairId] = useState<string>(SWAP_PAIRS[0].id)
  const [tilt, setTilt] = useState({ rotateX: 3.5, rotateY: -5 })

  const activePair = SWAP_PAIRS.find((p) => p.id === activePairId) ?? SWAP_PAIRS[0]
  const teachSkill = findSkill(activePair.teachId)
  const learnSkill = findSkill(activePair.learnId)

  const handleStagePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (motionPaused || event.pointerType !== 'mouse') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const stage = stageRef.current
    if (!stage) return

    const rect = stage.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5

    setTilt({
      rotateX: Math.max(-8, Math.min(8, -py * 13)),
      rotateY: Math.max(-10, Math.min(10, px * 15)),
    })
  }

  const resetStageTilt = () => {
    setTilt({ rotateX: 3.5, rotateY: -5 })
  }

  return (
    <section
      id="home"
      tabIndex={-1}
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip pb-16 pt-8 sm:pb-20 sm:pt-12 lg:pb-24 lg:pt-14"
    >
      {/* Ambient backdrop glow and perspective grid */}
      <div className="bg-grid-surface pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-24 left-1/4 h-[24rem] w-[24rem] rounded-full bg-violet-600/14 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 top-12 h-[22rem] w-[22rem] rounded-full bg-sky-500/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left copy column */}
        <motion.div
          initial={{ y: 12 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-200 sm:text-sm">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-violet-300" aria-hidden="true" />
            <span>Learn Something New. Teach Something You Love.</span>
          </div>

          <h1
            id="hero-heading"
            className="font-display mt-6 text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.75rem]"
          >
            Your Skills Are Someone Else&apos;s Next{' '}
            <span className="text-gradient">Opportunity.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Discover new skills, share what you know, and grow together through meaningful
            skill exchanges.
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => scrollToSection('explore-skills')}
              className="btn-primary px-7 py-3.5 text-sm sm:text-base"
            >
              Explore Skills
              <Compass className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('join-skillswap')}
              className="btn-secondary px-7 py-3.5 text-sm sm:text-base"
            >
              Join the Community
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Honest discipline shortcut links */}
          <div className="mt-10 border-t border-white/[0.08] pt-6">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-400">
              Jump to a discipline
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {(['Technology', 'Design', 'Creative', 'Communication'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onSelectCategoryShortcut(cat)}
                  className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-violet-400/40 hover:bg-violet-500/12 hover:text-white"
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right 3D Visual Stage */}
        <motion.div
          initial={{ scale: 0.985 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
          data-motion-paused={motionPaused ? 'true' : 'false'}
        >
          {/* Desktop spatial 3D showcase */}
          <div
            ref={stageRef}
            onPointerMove={handleStagePointerMove}
            onPointerLeave={resetStageTilt}
            className="scene-3d relative mx-auto hidden min-h-[520px] w-full max-w-[590px] items-center justify-center sm:flex"
            aria-label="Interactive 3D preview of complementary skill exchanges"
          >
            {/* Soft aura directly behind floating cards */}
            <div
              className="pointer-events-none absolute inset-8 rounded-full bg-gradient-to-tr from-violet-600/18 via-indigo-500/12 to-sky-400/14 blur-3xl"
              aria-hidden="true"
            />

            {/* Tilted orbital ring rendered in background stacking layer */}
            <div
              className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
              aria-hidden="true"
              style={{ perspective: '900px' }}
            >
              <div className="relative h-[440px] w-[440px] rounded-full border border-white/[0.12] animate-orbit-ring">
                <span className="absolute -top-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-sky-300 shadow-[0_0_14px_rgba(56,189,248,0.85)]" />
                <span className="absolute -bottom-1.5 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.85)]" />
              </div>
            </div>

            {/* Subtle dashed ecosystem connector curves uniting floating nodes */}
            <svg
              className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-45"
              viewBox="0 0 590 520"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M115 62 C 135 125, 165 130, 210 170"
                stroke="url(#conn-a)"
                strokeWidth="1.25"
                strokeDasharray="4 5"
              />
              <path
                d="M120 455 C 150 400, 185 390, 230 365"
                stroke="url(#conn-b)"
                strokeWidth="1.25"
                strokeDasharray="4 5"
              />
              <path
                d="M475 450 C 445 395, 415 390, 365 365"
                stroke="url(#conn-c)"
                strokeWidth="1.25"
                strokeDasharray="4 5"
              />
              <defs>
                <linearGradient id="conn-a" x1="115" y1="62" x2="210" y2="170" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#818cf8" stopOpacity="0.8" />
                  <stop offset="1" stopColor="#818cf8" stopOpacity="0.1" />
                </linearGradient>
                <linearGradient id="conn-b" x1="120" y1="455" x2="230" y2="365" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#fbbf24" stopOpacity="0.7" />
                  <stop offset="1" stopColor="#a78bfa" stopOpacity="0.1" />
                </linearGradient>
                <linearGradient id="conn-c" x1="475" y1="450" x2="365" y2="365" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#fb7185" stopOpacity="0.7" />
                  <stop offset="1" stopColor="#38bdf8" stopOpacity="0.1" />
                </linearGradient>
              </defs>
            </svg>

            <div
              className="stage-3d relative z-10 h-[500px] w-full"
              style={{
                transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              }}
            >
              {/* Back glass plane */}
              <div
                className="glass-panel layer-z-back pointer-events-none absolute left-12 right-12 top-16 bottom-16 rounded-[28px] border-white/[0.08] opacity-60"
                aria-hidden="true"
              >
                <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/12" />
                  </div>
                  <Layers className="h-3.5 w-3.5 text-slate-400/75" />
                </div>
              </div>

              {/* Floating CSS 3D prism cube */}
              <div
                className="pointer-events-none absolute right-6 top-6 z-10 animate-cube-drift"
                aria-hidden="true"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="prism-3d">
                  <div className="prism-face prism-front" />
                  <div className="prism-face prism-back" />
                  <div className="prism-face prism-right" />
                  <div className="prism-face prism-left" />
                  <div className="prism-face prism-top" />
                  <div className="prism-face prism-bottom" />
                </div>
              </div>

              {/* Center hero glass exchange card — interactive pair preview */}
              <div
                className="glass-panel-strong animate-float-a absolute left-1/2 top-1/2 z-20 w-[316px] -translate-x-1/2 -translate-y-1/2 rounded-3xl p-6"
                style={{ '--z-offset': '28px', '--r-base': '-0.4deg' } as React.CSSProperties}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-white/[0.12] bg-white/[0.05] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-200 whitespace-nowrap">
                    Skill Exchange
                  </span>
                  <ArrowLeftRight className="h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePair.id}
                    initial={{ opacity: 0.4, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-5 space-y-2.5"
                  >
                    <div className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br ${teachSkill.accent.iconBg} ${teachSkill.accent.ring} ${teachSkill.accent.iconColor}`}
                      >
                        <SkillIcon name={teachSkill.icon} className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                          You Teach
                        </p>
                        <p className="font-display truncate text-sm font-semibold text-white">
                          {teachSkill.name}
                        </p>
                      </div>
                    </div>

                    <div className="flex justify-center">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full border border-violet-300/25 bg-violet-500/18 text-violet-200">
                        <ArrowLeftRight className="h-3.5 w-3.5 rotate-90" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br ${learnSkill.accent.iconBg} ${learnSkill.accent.ring} ${learnSkill.accent.iconColor}`}
                      >
                        <SkillIcon name={learnSkill.icon} className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                          You Learn
                        </p>
                        <p className="font-display truncate text-sm font-semibold text-white">
                          {learnSkill.name}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/[0.08] pt-3.5 text-xs text-slate-300">
                  <span>{activePair.note}</span>
                  <span className="font-medium text-sky-300">Balanced swap</span>
                </div>
              </div>

              {/* Orbiting floating card 1: Python */}
              <div
                className="glass-panel animate-float-b absolute left-0 top-3 z-30 rounded-2xl px-4 py-3"
                style={{ '--z-offset': '52px', '--r-base': '-2.2deg' } as React.CSSProperties}
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-indigo-400/30 bg-gradient-to-br from-indigo-500/30 to-sky-500/18 text-indigo-300">
                    <SkillIcon name="terminal" className="h-4 w-4" />
                  </span>
                  <div className="whitespace-nowrap">
                    <p className="font-display text-sm font-semibold text-white">
                      Python Programming
                    </p>
                    <p className="text-[11px] text-indigo-300">Technology</p>
                  </div>
                </div>
              </div>

              {/* Orbiting floating card 2: Public Speaking */}
              <div
                className="glass-panel animate-float-a absolute bottom-2 left-2 z-30 rounded-2xl px-4 py-3"
                style={{ '--z-offset': '46px', '--r-base': '1.8deg' } as React.CSSProperties}
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-400/30 bg-gradient-to-br from-amber-500/24 to-purple-500/16 text-amber-300">
                    <SkillIcon name="mic" className="h-4 w-4" />
                  </span>
                  <div className="whitespace-nowrap">
                    <p className="font-display text-sm font-semibold text-white">
                      Public Speaking
                    </p>
                    <p className="text-[11px] text-amber-200">Communication</p>
                  </div>
                </div>
              </div>

              {/* Orbiting floating card 3: Video Editing */}
              <div
                className="glass-panel animate-float-c absolute bottom-4 right-0 z-30 rounded-2xl px-4 py-3"
                style={{ '--z-offset': '56px', '--r-base': '-1.6deg' } as React.CSSProperties}
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-rose-400/30 bg-gradient-to-br from-rose-500/26 to-violet-500/18 text-rose-300">
                    <SkillIcon name="film" className="h-4 w-4" />
                  </span>
                  <div className="whitespace-nowrap">
                    <p className="font-display text-sm font-semibold text-white">
                      Video Editing
                    </p>
                    <p className="text-[11px] text-rose-200">Creative</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile clean vertical showcase */}
          <div
            className="glass-panel-strong relative overflow-hidden rounded-3xl p-5 sm:hidden"
            aria-label="Preview of complementary skill exchange"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-200">
                Exchange Preview
              </span>
              <ArrowLeftRight className="h-4 w-4 text-sky-300" aria-hidden="true" />
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3">
              <div className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br ${teachSkill.accent.iconBg} ${teachSkill.accent.ring} ${teachSkill.accent.iconColor}`}
                >
                  <SkillIcon name={teachSkill.icon} className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                    Share what you know
                  </p>
                  <p className="font-display text-sm font-semibold text-white">
                    {teachSkill.name}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br ${learnSkill.accent.iconBg} ${learnSkill.accent.ring} ${learnSkill.accent.iconColor}`}
                >
                  <SkillIcon name={learnSkill.icon} className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                    Pick up something new
                  </p>
                  <p className="font-display text-sm font-semibold text-white">
                    {learnSkill.name}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive pair switcher + visible Pause/Play motion toggle */}
          <div className="mt-4 flex flex-col items-center justify-between gap-3 sm:flex-row">
            <div
              role="group"
              aria-label="Preview different skill exchange pairs"
              className="glass-pill inline-flex flex-wrap justify-center gap-1 rounded-full p-1"
            >
              {SWAP_PAIRS.map((pair) => {
                const isSelected = pair.id === activePairId
                return (
                  <button
                    key={pair.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActivePairId(pair.id)}
                    className={`relative rounded-full px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      isSelected ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                    }`}
                  >
                    {isSelected ? (
                      <motion.span
                        layoutId="hero-pair-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full border border-white/15 bg-white/[0.1]"
                        aria-hidden="true"
                      />
                    ) : null}
                    <span className="relative z-10">{pair.label}</span>
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onClick={() => setMotionPaused((prev) => !prev)}
              className="hidden items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-white/20 hover:bg-white/[0.07] hover:text-white sm:inline-flex"
            >
              {motionPaused ? (
                <>
                  <Play className="h-3 w-3" aria-hidden="true" />
                  <span>Play motion</span>
                </>
              ) : (
                <>
                  <Pause className="h-3 w-3" aria-hidden="true" />
                  <span>Pause motion</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>

      {/* Subtle desktop scroll cue */}
      <div className="mt-12 hidden justify-center lg:flex">
        <button
          type="button"
          onClick={() => scrollToSection('how-it-works')}
          className="group inline-flex flex-col items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-slate-400 transition-colors hover:text-slate-200"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
        </button>
      </div>
    </section>
  )
}
