import { ArrowLeftRight, Compass, Search, Share2, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

interface StepItem {
  number: string
  title: string
  description: string
  detail: string
  icon: typeof Compass
  iconBg: string
  visual: 'discover' | 'share' | 'exchange'
}

const STEPS: readonly StepItem[] = [
  {
    number: '01',
    title: 'Discover',
    description: 'Find skills you want to learn.',
    detail:
      'Browse across technology, design, creative media, communication, and business to spot the disciplines that excite you most.',
    icon: Compass,
    iconBg: 'from-sky-500/28 to-indigo-500/20 text-sky-300 border-sky-400/25',
    visual: 'discover',
  },
  {
    number: '02',
    title: 'Share',
    description: 'Offer your knowledge to others.',
    detail:
      'Every student knows something worth teaching—whether it is writing clean code, editing a timeline, or structuring a crisp presentation.',
    icon: Share2,
    iconBg: 'from-violet-500/28 to-fuchsia-500/18 text-violet-300 border-violet-400/25',
    visual: 'share',
  },
  {
    number: '03',
    title: 'Exchange',
    description: 'Connect and grow together.',
    detail:
      'Pair complementary strengths in focused sessions, project critiques, or walkthroughs so both sides leave sharper.',
    icon: ArrowLeftRight,
    iconBg: 'from-fuchsia-500/24 to-sky-500/20 text-fuchsia-300 border-fuchsia-400/25',
    visual: 'exchange',
  },
] as const

function StepDiagram({ variant }: { variant: StepItem['visual'] }) {
  if (variant === 'discover') {
    return (
      <div
        className="mt-6 rounded-2xl border border-white/[0.07] bg-[#07090f]/75 p-3.5"
        aria-hidden="true"
      >
        <div className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-xs text-slate-400">
          <Search className="h-3.5 w-3.5 text-sky-300" />
          <span>Filter by skill or topic...</span>
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          <span className="rounded-full border border-sky-400/25 bg-sky-500/12 px-2.5 py-0.5 text-[11px] text-sky-200">
            Technology
          </span>
          <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 text-[11px] text-slate-300">
            Design
          </span>
          <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 text-[11px] text-slate-300">
            Creative
          </span>
        </div>
      </div>
    )
  }

  if (variant === 'share') {
    return (
      <div
        className="mt-6 rounded-2xl border border-white/[0.07] bg-[#07090f]/75 p-3.5"
        aria-hidden="true"
      >
        <div className="flex items-center justify-between gap-2 rounded-xl border border-violet-400/22 bg-violet-500/[0.08] px-3 py-2.5">
          <div className="flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-violet-300" />
            <span className="text-xs font-medium text-white">Your strength</span>
          </div>
          <span className="rounded-full border border-violet-300/25 bg-violet-400/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-violet-200">
            Offer
          </span>
        </div>
        <div className="mt-2.5 flex items-center gap-2 px-1 text-[11px] text-slate-400">
          <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
          <span>Code reviews · Critiques · Tips</span>
        </div>
      </div>
    )
  }

  return (
    <div
      className="mt-6 rounded-2xl border border-white/[0.07] bg-[#07090f]/75 p-3.5"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="flex-1 truncate rounded-xl border border-sky-400/20 bg-sky-500/[0.08] px-2.5 py-2 text-center text-xs font-medium text-sky-200">
          Python
        </span>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-fuchsia-200">
          <ArrowLeftRight className="h-3.5 w-3.5" />
        </span>
        <span className="flex-1 truncate rounded-xl border border-fuchsia-400/20 bg-fuchsia-500/[0.08] px-2.5 py-2 text-center text-xs font-medium text-fuchsia-200">
          Design
        </span>
      </div>
      <div className="mt-2.5 flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
        <span>Mutual growth loop</span>
      </div>
    </div>
  )
}

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      tabIndex={-1}
      aria-labelledby="how-it-works-heading"
      className="relative py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-slate-200">
            How It Works
          </span>
          <h2
            id="how-it-works-heading"
            className="font-display mt-5 text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.75rem]"
          >
            Three simple steps to start{' '}
            <span className="text-gradient-accent">trading knowledge</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            No complicated setup. Just bring what you already practice and what you want to build next.
          </p>
        </div>

        <div className="relative mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
          {/* Connecting subtle beam on desktop */}
          <div
            className="pointer-events-none absolute left-[16%] right-[16%] top-[3.4rem] hidden h-px bg-gradient-to-r from-sky-400/35 via-violet-400/40 to-fuchsia-400/35 md:block"
            aria-hidden="true"
          />

          {STEPS.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.article
                key={step.number}
                initial={{ y: 14 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group glass-panel relative flex flex-col overflow-hidden rounded-3xl p-7 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)]"
              >
                {/* Oversized architectural ghost numeral */}
                <span
                  className="pointer-events-none absolute right-5 top-3 select-none font-display text-7xl font-bold leading-none tracking-tighter text-white/[0.055]"
                  aria-hidden="true"
                >
                  {step.number}
                </span>

                <div
                  className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border bg-gradient-to-br shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] transition-transform duration-300 group-hover:scale-105 ${step.iconBg}`}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                </div>

                <h3 className="font-display relative z-10 mt-6 text-2xl font-bold text-white">
                  {step.title}
                </h3>
                <p className="relative z-10 mt-1.5 text-sm font-medium text-slate-100">
                  {step.description}
                </p>
                <p className="relative z-10 mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">
                  {step.detail}
                </p>

                <StepDiagram variant={step.visual} />
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
