import { useState, type RefObject } from 'react'
import { LayoutGrid, List, RotateCcw, Search, SearchX, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  SKILL_CATEGORIES,
  type FilterCategory,
  type Skill,
} from '../data/skills'
import { SkillCard } from './SkillCard'

interface SkillsSectionProps {
  skills: readonly Skill[]
  allSkills: readonly Skill[]
  searchQuery: string
  activeCategory: FilterCategory
  searchInputRef: RefObject<HTMLInputElement | null>
  onSearchChange: (value: string) => void
  onCategoryChange: (category: FilterCategory) => void
  onResetFilters: () => void
  onExploreSkill: (skill: Skill) => void
}

const SEARCH_HINTS = ['react', 'brand', 'audio', 'pitch'] as const

export function SkillsSection({
  skills,
  allSkills,
  searchQuery,
  activeCategory,
  searchInputRef,
  onSearchChange,
  onCategoryChange,
  onResetFilters,
  onExploreSkill,
}: SkillsSectionProps) {
  const [layoutView, setLayoutView] = useState<'grid' | 'list'>('grid')
  const hasActiveFilters = searchQuery.trim().length > 0 || activeCategory !== 'All'

  const categoryCounts = SKILL_CATEGORIES.reduce<Record<FilterCategory, number>>(
    (acc, category) => {
      acc[category] =
        category === 'All'
          ? allSkills.length
          : allSkills.filter((skill) => skill.category === category).length
      return acc
    },
    {
      All: 0,
      Technology: 0,
      Design: 0,
      Communication: 0,
      Creative: 0,
      Business: 0,
    },
  )

  const handleHintClick = (hint: string) => {
    onCategoryChange('All')
    onSearchChange(hint)
    searchInputRef.current?.focus({ preventScroll: true })
  }

  return (
    <section
      id="explore-skills"
      tabIndex={-1}
      aria-labelledby="explore-skills-heading"
      className="relative py-20 sm:py-24 lg:py-28"
    >
      {/* Subtle section glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-24 h-[26rem] w-[40rem] -translate-x-1/2 rounded-full bg-indigo-600/8 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-sky-200">
              Explore Skills
            </span>
            <h2
              id="explore-skills-heading"
              className="font-display mt-5 text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.75rem]"
            >
              Find the next skill you want to{' '}
              <span className="text-gradient">learn or share</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Search by keyword or filter by discipline to discover complementary skills across the catalog.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 lg:justify-end">
            <p
              aria-live="polite"
              className="text-sm font-medium text-slate-300"
            >
              Showing <span className="font-semibold text-white">{skills.length}</span> of{' '}
              <span className="font-semibold text-white">{allSkills.length}</span> skills
            </p>

            {/* Grid / List layout toggle */}
            <div
              role="group"
              aria-label="Choose skill layout view"
              className="glass-pill inline-flex items-center rounded-full p-1"
            >
              <button
                type="button"
                aria-pressed={layoutView === 'grid'}
                aria-label="Grid view"
                onClick={() => setLayoutView('grid')}
                className={`inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                  layoutView === 'grid'
                    ? 'bg-white/[0.12] text-white'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                <LayoutGrid className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-pressed={layoutView === 'list'}
                aria-label="List view"
                onClick={() => setLayoutView('list')}
                className={`inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                  layoutView === 'list'
                    ? 'bg-white/[0.12] text-white'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                <List className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Search + Filter control bar */}
        <div className="glass-panel mt-10 rounded-3xl p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Search input */}
            <div className="relative w-full lg:max-w-sm">
              <label htmlFor="skill-search-input" className="sr-only">
                Search skills by name or description
              </label>
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                id="skill-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search skills or descriptions..."
                autoComplete="off"
                className="w-full rounded-2xl border border-white/[0.1] bg-[#07090f]/85 py-3 pl-11 pr-11 text-sm text-white placeholder:text-slate-400 transition-colors focus:border-violet-400/70 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : null}
            </div>

            {/* Category filter buttons with sliding shared-element pill & real counts */}
            <div
              role="group"
              aria-label="Filter skills by category"
              className="flex flex-wrap gap-1.5"
            >
              {SKILL_CATEGORIES.map((category) => {
                const isSelected = activeCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onCategoryChange(category)}
                    className={`relative inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      isSelected
                        ? 'border-transparent text-white'
                        : 'border-white/[0.08] bg-white/[0.03] text-slate-300 hover:border-white/20 hover:bg-white/[0.07] hover:text-white'
                    }`}
                  >
                    {isSelected ? (
                      <motion.span
                        layoutId="active-category-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full border border-violet-300/40 bg-gradient-to-r from-violet-600/90 via-purple-600/90 to-indigo-600/90 shadow-[0_8px_22px_-8px_rgba(139,92,246,0.75)]"
                        aria-hidden="true"
                      />
                    ) : null}
                    <span className="relative z-10">{category}</span>
                    <span
                      className={`relative z-10 rounded-full px-1.5 py-0.5 text-[10px] leading-none tabular-nums ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : 'bg-white/[0.06] text-slate-400'
                      }`}
                    >
                      {categoryCounts[category]}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Clickable search hint chips demonstrating description search */}
          <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-3">
            <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
              Try searching:
            </span>
            {SEARCH_HINTS.map((hint) => (
              <button
                key={hint}
                type="button"
                onClick={() => handleHintClick(hint)}
                className="rounded-full border border-white/[0.08] bg-white/[0.025] px-2.5 py-0.5 text-xs text-slate-300 transition-colors hover:border-violet-400/40 hover:bg-violet-500/12 hover:text-white"
              >
                {hint}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid / List or Empty State */}
        {skills.length > 0 ? (
          <motion.div
            layout
            className={
              layoutView === 'grid'
                ? 'mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'
                : 'mt-8 flex flex-col gap-3.5'
            }
          >
            <AnimatePresence mode="popLayout">
              {skills.map((skill) => (
                <motion.div
                  key={skill.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full"
                >
                  <SkillCard
                    skill={skill}
                    layoutView={layoutView}
                    onExplore={onExploreSkill}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="glass-panel mt-8 flex flex-col items-center rounded-3xl px-6 py-16 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-400/25 bg-violet-500/12 text-violet-300">
              <SearchX className="h-8 w-8" aria-hidden="true" />
            </div>
            <h3 className="font-display mt-5 text-2xl font-bold text-white">
              No matching skills found
            </h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
              We couldn&apos;t find any skills matching
              {searchQuery.trim() ? (
                <>
                  {' '}
                  &ldquo;<span className="font-semibold text-white">{searchQuery.trim()}</span>&rdquo;
                </>
              ) : null}
              {activeCategory !== 'All' ? (
                <>
                  {' '}
                  in <span className="font-semibold text-white">{activeCategory}</span>
                </>
              ) : null}
              . Try a broader keyword or switch back to all categories.
            </p>
            {hasActiveFilters ? (
              <button
                type="button"
                onClick={onResetFilters}
                className="btn-primary mt-6 px-6 py-2.5 text-sm"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Reset search &amp; filters
              </button>
            ) : null}
          </div>
        )}
      </div>
    </section>
  )
}
