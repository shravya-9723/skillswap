import { ArrowUp, CalendarClock, ChevronDown, Compass, Sparkles } from 'lucide-react'
import { scrollToSection } from '../utils/scroll'

const DAY_TWO_ITEMS = [
  'Interactive skill-exchange listing form (skill to teach & skill to learn).',
  'Client-side validation with accessible inline feedback.',
  'Structured submission preview state ready for future backend integration.',
] as const

export function JoinCTA() {
  return (
    <section
      id="join-skillswap"
      tabIndex={-1}
      aria-labelledby="join-heading"
      className="relative py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel-strong relative overflow-hidden rounded-[2rem] border-violet-400/25 p-8 text-center sm:p-12 lg:p-16">
          {/* Glowing top edge accent */}
          <div
            className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/75 to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute left-1/2 top-0 h-56 w-[30rem] -translate-x-1/2 rounded-full bg-violet-600/22 blur-[100px]"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/12 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-sky-200">
              <CalendarClock className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
              Day 2 Submission Anchor
            </span>

            <h2
              id="join-heading"
              className="font-display mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.9rem]"
            >
              Ready to <span className="text-gradient">Join SkillSwap?</span>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              This section is reserved for the interactive skill submission form planned for Day 2
              of the assessment. Submission functionality is intentionally not active in this Day 1 build.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => scrollToSection('explore-skills')}
                className="btn-primary px-7 py-3.5 text-sm sm:text-base"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                Explore Skills Catalog
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('home')}
                className="btn-secondary px-7 py-3.5 text-sm sm:text-base"
              >
                <ArrowUp className="h-4 w-4" aria-hidden="true" />
                Back to Top
              </button>
            </div>

            {/* Honest expandable scope disclosure (real interactive native element) */}
            <details className="roadmap-details group mx-auto mt-8 max-w-lg rounded-2xl border border-white/10 bg-[#070b1c]/65 text-left">
              <summary className="flex cursor-pointer items-center justify-between gap-3 px-5 py-3.5 text-sm font-semibold text-violet-100 transition-colors hover:text-white">
                <span className="inline-flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-violet-300" aria-hidden="true" />
                  What arrives here on Day 2
                </span>
                <ChevronDown
                  className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <ul className="space-y-2.5 border-t border-white/10 px-5 py-4 text-sm text-slate-300">
                {DAY_TWO_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </div>
      </div>
    </section>
  )
}
