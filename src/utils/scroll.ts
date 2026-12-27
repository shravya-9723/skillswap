/**
 * Scrolls smoothly to an in-page section target and moves focus to it
 * so keyboard and screen-reader users continue from the destination.
 */
export function scrollToSection(sectionId: string): void {
  const target = document.getElementById(sectionId)
  if (!target) return

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  target.scrollIntoView({
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
    block: 'start',
  })

  if (window.history.replaceState) {
    window.history.replaceState(null, '', `#${sectionId}`)
  }

  target.focus({ preventScroll: true })
}
