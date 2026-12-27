import { useId } from 'react'

interface LogoProps {
  className?: string
  showTagline?: boolean
}

export function Logo({ className = '', showTagline = false }: LogoProps) {
  const gradientId = useId()

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-violet-500/25 via-indigo-900/80 to-sky-500/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_8px_24px_-6px_rgba(124,58,237,0.55)]">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id={gradientId}
              x1="3"
              y1="4"
              x2="21"
              y2="20"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#c084fc" />
              <stop offset="52%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
          </defs>
          <path
            d="M4 9h13.5l-3.5-3.5M20 15H6.5l3.5 3.5"
            stroke={`url(#${gradientId})`}
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="4" cy="9" r="1.75" fill="#38bdf8" />
          <circle cx="20" cy="15" r="1.75" fill="#c084fc" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-bold tracking-tight text-white">
          Skill<span className="text-gradient-accent">Swap</span>
        </span>
        {showTagline ? (
          <span className="mt-1 text-[11px] font-medium tracking-wide text-slate-400">
            Peer Skill Exchange
          </span>
        ) : null}
      </span>
    </span>
  )
}
