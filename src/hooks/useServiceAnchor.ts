import { useEffect } from 'react'

/** Align service deep links after fonts/load, and discard stale work on rapid hash changes. */
export function useServiceAnchor(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return
    let cancelled = false
    let generation = 0
    let frame = 0

    const align = (event?: Event) => {
      const hash = window.location.hash
      const section = document.getElementById(hash.slice(1))
      const request = ++generation
      cancelAnimationFrame(frame)
      if (!section) return
      const current = () => !cancelled && request === generation && hash === window.location.hash

      void Promise.allSettled([
        document.fonts.load('500 32px "Plus Jakarta Sans"'),
        document.fonts.load('14px Inter'),
        document.fonts.load('italic 40px "Instrument Serif"'),
        document.fonts.load('10px "JetBrains Mono"'),
      ]).then(() => document.fonts.ready).then(() => {
        if (!current()) return
        frame = requestAnimationFrame(() => {
          frame = requestAnimationFrame(() => {
            if (!current()) return
            const smooth = event?.type === 'hashchange' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
            section.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant', block: 'start' })
            section.focus({ preventScroll: true })
          })
        })
      })
    }

    window.addEventListener('hashchange', align)
    if (document.readyState === 'complete') align()
    else window.addEventListener('load', align, { once: true })
    return () => {
      cancelled = true
      generation++
      cancelAnimationFrame(frame)
      window.removeEventListener('load', align)
      window.removeEventListener('hashchange', align)
    }
  }, [enabled])
}
