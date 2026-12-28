import { useEffect, useState } from 'react'
import { ArrowRight, LogIn, Menu, Search, User, X } from 'lucide-react'
import { useAuth } from '../context/useAuth'
import type { AppView } from '../types/platform'
import { Logo } from './Logo'
import { scrollToSection } from '../utils/scroll'

interface NavItem {
  id: string
  label: string
}

interface NavbarProps {
  activeView: AppView
  onNavigateView: (view: AppView) => void
  onOpenAuth: (mode?: 'login' | 'register') => void
  onFocusSearch: () => void
}

const NAV_ITEMS: readonly NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'explore-skills', label: 'Explore Skills' },
] as const

const OBSERVED_SECTION_IDS = ['home', 'how-it-works', 'explore-skills', 'community', 'join-skillswap']

function detectNativeScrollspy(): boolean {
  return (
    typeof CSS !== 'undefined' &&
    typeof CSS.supports === 'function' &&
    CSS.supports('scroll-target-group: auto')
  )
}

export function Navbar({
  activeView,
  onNavigateView,
  onOpenAuth,
  onFocusSearch,
}: NavbarProps) {
  const { user, profile } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState<string>('home')
  const [usesNativeScrollspy] = useState<boolean>(detectNativeScrollspy)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Sync aria-current via native scroll-target-group when supported,
  // with an IntersectionObserver fallback for other browsers.
  useEffect(() => {
    if (usesNativeScrollspy) {
      const syncFromNative = () => {
        const current = document.querySelector<HTMLAnchorElement>('.nav-scrollspy a:target-current')
        const href = current?.getAttribute('href')
        if (href && href.startsWith('#')) {
          setActiveId(href.slice(1))
        }
      }
      syncFromNative()
      document.addEventListener('scrollend', syncFromNative)
      window.addEventListener('resize', syncFromNative, { passive: true })
      return () => {
        document.removeEventListener('scrollend', syncFromNative)
        window.removeEventListener('resize', syncFromNative)
      }
    }

    const sections = OBSERVED_SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    )
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        }
      },
      { rootMargin: '-42% 0px -48% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [usesNativeScrollspy])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const handleNavigate = (event: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    event.preventDefault()
    setMobileOpen(false)
    setActiveId(sectionId)
    if (activeView !== 'home') {
      onNavigateView('home')
      window.setTimeout(() => scrollToSection(sectionId), 60)
      return
    }
    scrollToSection(sectionId)
  }

  const handleOpenWorkspace = (view: AppView) => {
    setMobileOpen(false)
    onNavigateView(view)
  }

  const handleSearchClick = () => {
    setMobileOpen(false)
    if (activeView !== 'home') {
      onNavigateView('home')
      window.setTimeout(() => onFocusSearch(), 80)
      return
    }
    onFocusSearch()
  }

  return (
    <header
      className={`sticky top-0 z-40 px-3 transition-[padding] duration-300 sm:px-6 ${
        scrolled ? 'pt-3' : 'pt-0'
      }`}
    >
      <div
        className={`mx-auto flex items-center justify-between gap-4 transition-[max-width,height,border-radius,background-color,border-color,box-shadow,padding] duration-300 ${
          scrolled
            ? 'h-[3.75rem] max-w-5xl rounded-full border border-white/12 bg-[#0c0f19]/82 px-4 shadow-[0_18px_50px_-18px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl sm:px-5'
            : 'h-[4.5rem] max-w-7xl rounded-none border border-transparent bg-transparent px-1 sm:px-2'
        }`}
      >
        <a
          href="#home"
          onClick={(e) => handleNavigate(e, 'home')}
          aria-label="SkillSwap home"
          className="rounded-xl transition-opacity hover:opacity-90"
        >
          <Logo />
        </a>

        {/* Desktop navigation with native scrollspy */}
        <nav
          aria-label="Primary navigation"
          className={`${activeView === 'home' ? 'nav-scrollspy' : ''} hidden items-center gap-0.5 rounded-full p-1 lg:flex ${
            scrolled ? '' : 'border border-white/[0.08] bg-[#101320]/70 backdrop-blur-md'
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === 'home' && activeId === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavigate(e, item.id)}
                aria-current={isActive ? 'true' : undefined}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium whitespace-nowrap ${
                  !usesNativeScrollspy && isActive ? 'target-current' : ''
                }`}
              >
                {item.label}
              </a>
            )
          })}
          <button
            type="button"
            onClick={() => handleOpenWorkspace('exchanges')}
            className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors whitespace-nowrap ${
              activeView !== 'home'
                ? 'bg-violet-600/25 text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Exchanges
          </button>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={handleSearchClick}
            aria-label="Jump to skill search (press slash)"
            className="inline-flex h-9 items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.04] px-3 text-xs font-medium text-slate-300 transition-colors hover:border-violet-400/35 hover:bg-white/[0.08] hover:text-white"
          >
            <Search className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <kbd className="hidden rounded border border-white/15 bg-white/[0.06] px-1.5 py-0.5 font-sans text-[10px] leading-none text-slate-300 xl:inline">
              /
            </kbd>
          </button>

          {user ? (
            <button
              type="button"
              onClick={() => handleOpenWorkspace('profile')}
              className="btn-secondary px-3.5 py-2 text-xs whitespace-nowrap"
            >
              <User className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
              <span>{profile?.displayName ?? user.displayName ?? 'Profile'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="btn-secondary px-3.5 py-2 text-xs whitespace-nowrap"
            >
              <LogIn className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
              <span>Sign In</span>
            </button>
          )}

          <a
            href="#join-skillswap"
            onClick={(e) => handleNavigate(e, 'join-skillswap')}
            className="btn-primary hidden px-4 py-2 text-xs whitespace-nowrap xl:inline-flex"
          >
            Start Exchange
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile & Tablet actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={handleSearchClick}
            aria-label="Jump to skill search"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-slate-200 transition-colors hover:bg-white/10"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-slate-100 transition-colors hover:bg-white/10"
          >
            {mobileOpen ? (
              <X className="h-4.5 w-4.5" aria-hidden="true" />
            ) : (
              <Menu className="h-4.5 w-4.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet navigation panel */}
      {mobileOpen ? (
        <div
          id="mobile-nav-panel"
          className="mx-auto mt-2 max-w-md rounded-3xl border border-white/12 bg-[#0c0f19]/96 p-3 shadow-2xl backdrop-blur-xl lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavigate(e, item.id)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'border border-violet-400/30 bg-violet-500/15 text-white'
                      : 'border border-transparent text-slate-200 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive ? (
                    <span className="h-2 w-2 rounded-full bg-violet-400" aria-hidden="true" />
                  ) : null}
                </a>
              )
            })}
            <button
              type="button"
              onClick={() => handleOpenWorkspace('exchanges')}
              className="flex items-center justify-between rounded-2xl border border-transparent px-4 py-3 text-left text-base font-medium text-slate-200 transition-colors hover:bg-white/5 hover:text-white"
            >
              Explore Exchanges
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                if (user) {
                  handleOpenWorkspace('profile')
                } else {
                  onOpenAuth('login')
                }
              }}
              className="flex items-center justify-between rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-left text-base font-medium text-violet-200 transition-colors hover:bg-white/8"
            >
              {user ? `Profile (${profile?.displayName ?? 'Account'})` : 'Sign In / Register'}
            </button>
            <a
              href="#join-skillswap"
              onClick={(e) => handleNavigate(e, 'join-skillswap')}
              className="btn-primary mt-2 w-full px-5 py-3 text-sm"
            >
              Join SkillSwap
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
