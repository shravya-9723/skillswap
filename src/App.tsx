import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { SkillsSection } from './components/SkillsSection'
import { CommunitySection } from './components/CommunitySection'
import { JoinCTA } from './components/JoinCTA'
import { Footer } from './components/Footer'
import { SkillDetailDialog } from './components/SkillDetailDialog'
import { SKILLS, type FilterCategory, type Skill } from './data/skills'
import { scrollToSection } from './utils/scroll'

export function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('All')
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)

  const filteredSkills = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase()

    return SKILLS.filter((skill) => {
      const matchesCategory = activeCategory === 'All' || skill.category === activeCategory
      if (!matchesCategory) return false

      if (!normalizedQuery) return true

      return (
        skill.name.toLowerCase().includes(normalizedQuery) ||
        skill.description.toLowerCase().includes(normalizedQuery)
      )
    })
  }, [searchQuery, activeCategory])

  const handleResetFilters = useCallback(() => {
    setSearchQuery('')
    setActiveCategory('All')
  }, [])

  const handleFocusSearch = useCallback(() => {
    scrollToSection('explore-skills')
    window.setTimeout(() => {
      searchInputRef.current?.focus({ preventScroll: true })
    }, 220)
  }, [])

  // Keyboard "/" shortcut to jump straight to skill search
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return
      if (selectedSkill) return

      const target = event.target as HTMLElement | null
      const tag = target?.tagName.toLowerCase()
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) {
        return
      }

      event.preventDefault()
      handleFocusSearch()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleFocusSearch, selectedSkill])

  const handleCategoryShortcut = useCallback(
    (category: 'Technology' | 'Design' | 'Creative' | 'Communication') => {
      setActiveCategory(category)
      setSearchQuery('')
      scrollToSection('explore-skills')
    },
    [],
  )

  const handleExploreSkill = useCallback((skill: Skill) => {
    setSelectedSkill(skill)
  }, [])

  const handleCloseDialog = useCallback(() => {
    setSelectedSkill(null)
  }, [])

  const handleJumpToJoin = useCallback(() => {
    scrollToSection('join-skillswap')
  }, [])

  // Smoothly switch the open modal directly to the complementary paired skill
  const handleSelectPairing = useCallback((pairingName: string) => {
    const match = SKILLS.find(
      (item) => item.name.toLowerCase() === pairingName.toLowerCase(),
    )
    if (match) {
      setSelectedSkill(match)
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip">
        <div className="noise-overlay" aria-hidden="true" />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-violet-600 focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>

        <Navbar onFocusSearch={handleFocusSearch} />

        <main id="main-content" tabIndex={-1}>
          <Hero onSelectCategoryShortcut={handleCategoryShortcut} />
          <HowItWorks />
          <SkillsSection
            skills={filteredSkills}
            allSkills={SKILLS}
            searchQuery={searchQuery}
            activeCategory={activeCategory}
            searchInputRef={searchInputRef}
            onSearchChange={setSearchQuery}
            onCategoryChange={setActiveCategory}
            onResetFilters={handleResetFilters}
            onExploreSkill={handleExploreSkill}
          />
          <CommunitySection />
          <JoinCTA />
        </main>

        <Footer />

        <SkillDetailDialog
          skill={selectedSkill}
          onClose={handleCloseDialog}
          onJumpToJoin={handleJumpToJoin}
          onSelectPairing={handleSelectPairing}
        />
      </div>
    </MotionConfig>
  )
}

export default App
