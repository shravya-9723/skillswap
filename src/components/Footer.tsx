import { Logo } from './Logo'

const CURRENT_YEAR = new Date().getFullYear()

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'explore-skills', label: 'Explore Skills' },
  { id: 'community', label: 'Community' },
  { id: 'join-skillswap', label: 'Join SkillSwap' },
] as const

interface FooterProps {
  onNavigateSection: (sectionId: string) => void
  onOpenExchanges: () => void
}

export function Footer({ onNavigateSection, onOpenExchanges }: FooterProps) {
  const handleNavigate = (event: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    event.preventDefault()
    onNavigateSection(sectionId)
  }

  return (
    <footer className="border-t border-white/10 bg-[#050814]/85 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-6">
            <a
              href="#home"
              onClick={(e) => handleNavigate(e, 'home')}
              aria-label="SkillSwap home"
              className="inline-flex rounded-xl transition-opacity hover:opacity-90"
            >
              <Logo showTagline />
            </a>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              A student-focused skill exchange platform built around a simple idea:
              learn something new, teach something you love, and grow through collaboration.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="md:col-span-6 md:flex md:justify-end"
          >
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">
                Navigate
              </h2>
              <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2.5 text-sm sm:flex sm:flex-wrap sm:gap-x-6">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => handleNavigate(e, link.id)}
                      className="text-slate-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={onOpenExchanges}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    Explore Exchanges
                  </button>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {CURRENT_YEAR} SkillSwap. All rights reserved.</p>
          <p>Student-to-student skill exchange platform</p>
        </div>
      </div>
    </footer>
  )
}
