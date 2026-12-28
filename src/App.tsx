import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { AuthProvider } from './context/AuthContext'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { SkillsSection } from './components/SkillsSection'
import { CommunitySection } from './components/CommunitySection'
import { JoinCTA, type JoinCTAHandle } from './components/JoinCTA'
import { Footer } from './components/Footer'
import { SkillDetailDialog } from './components/SkillDetailDialog'
import { AuthDialog } from './components/workspace/AuthDialog'
import { SKILLS, type FilterCategory, type Skill } from './data/skills'
import type { ExchangeFieldTarget } from './types/exchange'
import type { AppView } from './types/platform'
import { scrollToSection } from './utils/scroll'

const WorkspaceSection = lazy(() =>
  import('./components/workspace/WorkspaceSection').then((m) => ({
    default: m.WorkspaceSection,
  })),
)

function readInitialView(): AppView {
  if (typeof window === 'undefined') return 'home'
  const hash = window.location.hash
  if (hash === '#/exchanges') return 'exchanges'
  if (hash === '#/matches') return 'matches'
  if (hash === '#/requests') return 'requests'
  if (hash === '#/saved') return 'saved'
  if (hash === '#/profile') return 'profile'
  return 'home'
}

function SkillSwapApp() {
  const [activeView, setActiveView] = useState<AppView>(readInitialView)
  const [authDialogOpen, setAuthDialogOpen] = useState(false)
  const [authInitialMode, setAuthInitialMode] = useState<'login' | 'register'>('login')

  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('All')
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)
  const joinCtaRef = useRef<JoinCTAHandle>(null)

  const navigateView = useCallback((view: AppView) => {
    setActiveView(view)
    if (typeof window !== 'undefined' && window.history.replaceState) {
      window.history.replaceState(null, '', view === 'home' ? '#home' : `#/${view}`)
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  const openAuth = useCallback((mode: 'login' | 'register' = 'login') => {
    setAuthInitialMode(mode)
    setAuthDialogOpen(true)
  }, [])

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
    if (activeView !== 'home') {
      navigateView('home')
    }
    window.setTimeout(() => {
      scrollToSection('explore-skills')
      window.setTimeout(() => {
        searchInputRef.current?.focus({ preventScroll: true })
      }, 220)
    }, 40)
  }, [activeView, navigateView])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return
      if (selectedSkill || authDialogOpen) return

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
  }, [handleFocusSearch, selectedSkill, authDialogOpen])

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

  const handlePrefillExchange = useCallback(
    (skillName: string, target: ExchangeFieldTarget) => {
      if (activeView !== 'home') {
        navigateView('home')
      }
      window.setTimeout(() => {
        scrollToSection('join-skillswap')
        joinCtaRef.current?.prefillSkill(skillName, target)
      }, 50)
    },
    [activeView, navigateView],
  )

  const handleSelectPairing = useCallback((pairingName: string) => {
    const match = SKILLS.find(
      (item) => item.name.toLowerCase() === pairingName.toLowerCase(),
    )
    if (match) {
      setSelectedSkill(match)
    }
  }, [])

  const handleJumpToLocalDrafts = useCallback(() => {
    navigateView('home')
    window.setTimeout(() => scrollToSection('join-skillswap'), 80)
  }, [navigateView])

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

        <Navbar
          activeView={activeView}
          onNavigateView={navigateView}
          onOpenAuth={openAuth}
          onFocusSearch={handleFocusSearch}
        />

        <main id="main-content" tabIndex={-1}>
          {activeView === 'home' ? (
            <>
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
              <JoinCTA
                ref={joinCtaRef}
                onOpenExchanges={() => navigateView('exchanges')}
              />
            </>
          ) : (
            <Suspense
              fallback={
                <div className="mx-auto max-w-7xl px-4 py-24 text-center text-sm text-slate-400">
                  Loading workspace...
                </div>
              }
            >
              <WorkspaceSection
                activeView={activeView}
                onNavigate={navigateView}
                onOpenAuth={openAuth}
                onJumpToLocalDrafts={handleJumpToLocalDrafts}
              />
            </Suspense>
          )}
        </main>

        <Footer
          onNavigateSection={(sectionId) => {
            if (activeView !== 'home') {
              navigateView('home')
              window.setTimeout(() => scrollToSection(sectionId), 60)
              return
            }
            scrollToSection(sectionId)
          }}
          onOpenExchanges={() => navigateView('exchanges')}
        />

        <SkillDetailDialog
          skill={selectedSkill}
          onClose={handleCloseDialog}
          onPrefillExchange={handlePrefillExchange}
          onSelectPairing={handleSelectPairing}
        />

        <AuthDialog
          open={authDialogOpen}
          initialMode={authInitialMode}
          onClose={() => setAuthDialogOpen(false)}
          onAuthenticated={() => {
            if (activeView === 'home') {
              navigateView('exchanges')
            }
          }}
        />
      </div>
    </MotionConfig>
  )
}

export function App() {
  return (
    <AuthProvider>
      <SkillSwapApp />
    </AuthProvider>
  )
}

export default App
