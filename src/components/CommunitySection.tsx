import { useState } from 'react'
import {
  ArrowRight,
  BookMarked,
  Lightbulb,
  Pause,
  Play,
  RefreshCw,
  Users,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { SKILLS } from '../data/skills'
import { SkillIcon } from './SkillIcon'
import { scrollToSection } from '../utils/scroll'

const PRINCIPLES = [
  {
    title: 'Teach to deepen mastery',
    description:
      'Explaining a concept clearly sharpens your own craft while helping another student move forward.',
    icon: Lightbulb,
    tint: 'hover:border-amber-400/30',
    iconClass: 'border-amber-400/25 bg-amber-500/12 text-amber-300',
    span: 'lg:col-span-4',
  },
  {
    title: 'Cross-discipline perspective',
    description:
      'Pairing technical, design, creative, and communication strengths sparks stronger projects and sharper thinking.',
    icon: RefreshCw,
    tint: 'hover:border-sky-400/30',
    iconClass: 'border-sky-400/25 bg-sky-500/12 text-sky-300',
    span: 'lg:col-span-4',
  },
  {
    title: 'Built for mutual growth',
    description:
      'Every exchange starts from curiosity and respect—whether you are just starting out or already building.',
    icon: BookMarked,
    tint: 'hover:border-emerald-400/30',
    iconClass: 'border-emerald-400/25 bg-emerald-500/12 text-emerald-300',
    span: 'lg:col-span-4',
  },
] as const

const LOOP_STEPS = [
  {
    step: '01 · Offer',
    title: 'A skill you enjoy teaching',
    detail: 'Code reviews, design critiques, editing tips, or pitch coaching.',
    dot: 'bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.8)]',
    label: 'text-sky-300',
    border: 'border-sky-400/20',
  },
  {
    step: '02 · Match',
    title: 'Complementary curiosity',
    detail: 'Connect with a student whose strengths line up with your goals.',
    dot: 'bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.8)]',
    label: 'text-violet-300',
    border: 'border-violet-400/25',
  },
  {
    step: '03 · Grow',
    title: 'Shared progress together',
    detail: 'Leave with sharper skills, better feedback, and real momentum.',
    dot: 'bg-fuchsia-400 shadow-[0_0_12px_rgba(232,121,249,0.8)]',
    label: 'text-fuchsia-300',
    border: 'border-fuchsia-400/20',
  },
] as const

export function CommunitySection() {
  const [tickerPaused, setTickerPaused] = useState(false)

  return (
    <section
      id="community"
      tabIndex={-1}
      aria-labelledby="community-heading"
      className="relative py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric 2026 Bento Grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Top-left wide spotlight card */}
          <div className="glass-panel-strong relative flex flex-col justify-between overflow-hidden rounded-[2rem] p-8 sm:p-10 lg:col-span-7 lg:p-12">
            <div
              className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-violet-600/16 blur-[90px]"
              aria-hidden="true"
            />
            <div className="relative">
              <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-slate-200">
                <Users className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
                Knowledge Exchange Community
              </span>

              <h2
                id="community-heading"
                className="font-display mt-6 text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.7rem] lg:leading-[1.12]"
              >
                Learning accelerates when knowledge moves in{' '}
                <span className="text-gradient">both directions</span>
              </h2>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                You do not need to know everything to contribute. Share a skill you already enjoy
                practicing, and connect with peers who can introduce you to something completely new.
              </p>
            </div>

            <div className="relative mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('join-skillswap')}
                className="btn-primary px-7 py-3 text-sm"
              >
                Prepare to Share Your Skill
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('explore-skills')}
                className="btn-secondary px-5 py-3 text-sm"
              >
                Browse Catalog
              </button>
            </div>
          </div>

          {/* Right vertical Knowledge Loop Bento tile with connecting rail */}
          <motion.div
            initial={{ y: 12 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel relative overflow-hidden rounded-[2rem] p-7 sm:p-8 lg:col-span-5"
          >
            <div
              className="pointer-events-none absolute -bottom-20 -right-20 h-56 w-56 rounded-full bg-sky-500/14 blur-[90px]"
              aria-hidden="true"
            />

            <p className="relative text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
              The Exchange Loop
            </p>

            <div className="relative mt-6 space-y-4">
              {/* Vertical rail */}
              <div
                className="pointer-events-none absolute bottom-6 left-[1.15rem] top-6 w-px bg-gradient-to-b from-sky-400/50 via-violet-400/50 to-fuchsia-400/50"
                aria-hidden="true"
              />

              {LOOP_STEPS.map((item) => (
                <div key={item.step} className="relative flex items-start gap-4">
                  <span className="relative z-10 mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#0b0e18]">
                    <span className={`h-2.5 w-2.5 rounded-full ${item.dot}`} />
                  </span>
                  <div
                    className={`flex-1 rounded-2xl border bg-white/[0.025] p-4 ${item.border}`}
                  >
                    <span className={`text-[11px] font-semibold uppercase tracking-wider ${item.label}`}>
                      {item.step}
                    </span>
                    <h3 className="font-display mt-1 text-base font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Bottom 3 Bento Principle Tiles */}
          {PRINCIPLES.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className={`glass-panel rounded-3xl p-6 transition-colors duration-200 ${item.span} ${item.tint}`}
              >
                <span
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${item.iconClass}`}
                >
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <h3 className="font-display mt-4 text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* Subtle pausable discipline ticker strip */}
        <div
          className="ticker-shell mt-12 rounded-full border border-white/[0.08] bg-[#0c0f19]/65 px-4 py-3 backdrop-blur-md"
          data-ticker-paused={tickerPaused ? 'true' : 'false'}
        >
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setTickerPaused((prev) => !prev)}
              aria-label={tickerPaused ? 'Play discipline ticker' : 'Pause discipline ticker'}
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-colors hover:border-white/25 hover:text-white"
            >
              {tickerPaused ? (
                <Play className="h-3 w-3" aria-hidden="true" />
              ) : (
                <Pause className="h-3 w-3" aria-hidden="true" />
              )}
            </button>

            <div className="ticker-mask relative flex-1 overflow-hidden" aria-hidden="true">
              <div className="animate-ticker flex w-max items-center gap-7 pr-7">
                {[...SKILLS, ...SKILLS].map((skill, idx) => (
                  <span
                    key={`${skill.id}-${idx}`}
                    className="inline-flex items-center gap-2 whitespace-nowrap text-xs font-medium text-slate-300"
                  >
                    <SkillIcon
                      name={skill.icon}
                      className={`h-3.5 w-3.5 ${skill.accent.iconColor}`}
                    />
                    <span>{skill.name}</span>
                    <span className="h-1 w-1 rounded-full bg-white/20" />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
