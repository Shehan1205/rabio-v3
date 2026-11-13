import { useEffect, type RefObject } from 'react'

/** One observer for all section reveals; no scroll-driven React rendering. */
export function useSiteMotion(root: RefObject<HTMLDivElement | null>, ready: boolean, reduced: boolean) {
  useEffect(() => {
    const element = root.current
    if (!element || !ready || reduced || !('IntersectionObserver' in window)) return
    element.classList.add('reveal-enabled')
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-visible', 'true')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: .08, rootMargin: '0px 0px -24px 0px' })
    element.querySelectorAll('[data-reveal]').forEach(node => observer.observe(node))
    return () => { observer.disconnect(); element.classList.remove('reveal-enabled') }
  }, [root, ready, reduced])
}
