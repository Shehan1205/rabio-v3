import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { RABIO_GEOMETRY } from './rabio-geometry'
import './BrandIntro.css'

const INTRO_KEY = 'rabio:v3:intro-seen'
const { width, height, paths } = RABIO_GEOMETRY
const colors = { cyan: '#78edf2', violet: '#ae80ff', white: '#e9e5ff' }
const duration = 6.7

// Incoming curves terminate at actual traced contour vertices, in source-pixel space.
const entries = paths.slice(0, 3).map((path, index) => {
  const [x, y] = path.start
  const origins = [[-6500, -2000], [6500, 1200], [-4000, 6500]]
  const [ox, oy] = origins[index]
  return { d: `M${ox} ${oy}C${ox * .25} ${oy * .25} ${x - 700} ${y - 600} ${x} ${y}`, material: path.material }
})

export default function BrandIntro({ onComplete, reduced }: { onComplete: () => void; reduced: boolean }) {
  const [leaving, setLeaving] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const skipRef = useRef<HTMLButtonElement>(null)
  const timelineRef = useRef<gsap.core.Timeline | null>(null)
  const maskId = `rabio-formation-${useId().replaceAll(':', '')}`
  const finish = useCallback(() => {
    timelineRef.current?.pause()
    setLeaving(true)
  }, [])

  useEffect(() => {
    const oldOverflow = document.body.style.overflow
    const oldPadding = document.body.style.paddingRight
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`
    skipRef.current?.focus({ preventScroll: true })
    return () => {
      document.body.style.overflow = oldOverflow
      document.body.style.paddingRight = oldPadding
    }
  }, [])

  useLayoutEffect(() => {
    if (reduced) {
      const timer = window.setTimeout(finish, 1800)
      return () => clearTimeout(timer)
    }
    const context = gsap.context(() => {
      const root = rootRef.current!
      const timeline = gsap.timeline({ onComplete: finish, data: 'rabio-intro' })
      timelineRef.current = timeline
      const initializeStroke = (path: SVGPathElement) => {
        const length = path.getTotalLength()
        gsap.set(path, { visibility: 'hidden', strokeDasharray: `${length} ${length}`, strokeDashoffset: length })
        return length
      }

      root.querySelectorAll<SVGPathElement>('.formation-entry').forEach((path, index) => {
        const length = initializeStroke(path)
        const start = .08 + index * .23
        timeline.set(path, { visibility: 'visible' }, start)
        timeline.to(path, { strokeDashoffset: 0, duration: .9, ease: 'power2.in' }, start)
        timeline.to(path, { strokeDashoffset: -length, duration: .9, ease: 'power2.out' }, start + .9)
      })

      paths.forEach((route, index) => {
        const strokes = root.querySelectorAll<SVGPathElement>(`[data-route="${route.id}"]`)
        strokes.forEach(initializeStroke)
        // Ear/outer silhouette leads; inner face, eye, feathers and circuits follow.
        const start = index < 3 ? .98 + index * .23 : route.group === 'silhouette' ? 1.4 + (index % 5) * .13 : 1.72 + (index % 4) * .17
        const drawDuration = index === 0 ? 3.25 : route.id === 'silver-0' ? 2.8 : 1.45 + Math.min(route.area / 100000, .8)
        timeline.set(strokes, { visibility: 'visible' }, start)
        timeline.to(strokes, { strokeDashoffset: 0, duration: drawDuration, ease: 'power1.inOut' }, start)
        // The PNG is ALWAYS opaque. Only these same contour strokes paint its reveal mask.
        // Widening starts DURING contour drawing, not after the trails have finished.
        const reveal = root.querySelector<SVGPathElement>(`.formation-mask [data-route="${route.id}"]`)!
        timeline.to(reveal, { attr: { 'stroke-width': 340 }, duration: drawDuration - .25, ease: 'power1.inOut' }, start + .25)
      })

      timeline.to('.formation-contours', { opacity: .35, duration: .5 }, 3.8)
      timeline.to('.formation-contours', { opacity: 0, duration: .65 }, 4.45)
      timeline.fromTo('.intro-wordmark span', { y: 18, opacity: 0 }, { y: 0, opacity: 1, stagger: .085, duration: .7, ease: 'power3.out' }, 4.45)
      timeline.fromTo('.intro-subtitle', { y: 8, opacity: 0, letterSpacing: '.5em' }, { y: 0, opacity: 1, letterSpacing: '.3em', duration: .8 }, 5)
      timeline.fromTo('.intro-progress', { scaleX: 0 }, { scaleX: 1, duration, ease: 'none' }, 0)
    }, rootRef)
    return () => { context.revert(); timelineRef.current = null }
  }, [reduced, finish])

  useEffect(() => {
    if (!leaving) return
    try { sessionStorage.setItem(INTRO_KEY, 'true') } catch { /* Storage is optional. */ }
    const timer = window.setTimeout(onComplete, reduced ? 0 : 650)
    return () => clearTimeout(timer)
  }, [leaving, onComplete, reduced])

  return <div ref={rootRef} className={`intro intro-formation${leaving ? ' intro--leaving' : ''}${reduced ? ' intro--reduced' : ''}`} role="dialog" aria-modal="true" aria-labelledby="intro-title"
    onKeyDown={event => {
      if (event.key === 'Escape') finish()
      if (event.key === 'Tab') { event.preventDefault(); skipRef.current?.focus() }
    }}>
    <span className="intro-corner eyebrow">RABIO / A NEW PERSPECTIVE</span>
    <button ref={skipRef} className="intro-skip" onClick={finish}>{reduced ? 'Continue' : 'Skip intro'} <span aria-hidden="true">↗</span></button>
    <div className="intro-identity">
      <svg className="formation-emblem" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Authentic Rabio rabbit emblem forming from light trails">
        {!reduced && <defs>
          <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width={width} height={height} style={{ maskType: 'luminance' }}>
            <g className="formation-mask" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              {paths.map(path => <path key={path.id} data-route={path.id} d={path.d} />)}
            </g>
          </mask>
        </defs>}
        {/* The source texture never fades: geometry-driven masks uncover it as strokes draw. */}
        <image className="formation-original" href="/brand/rabio-logo.png" width={width} height={height} preserveAspectRatio="xMidYMid meet" mask={reduced ? undefined : `url(#${maskId})`} />
        {!reduced && <>
          <g className="formation-entries" fill="none" strokeWidth="4" strokeLinecap="round">
            {entries.map((entry, index) => <path key={index} className="formation-entry" stroke={colors[entry.material]} d={entry.d} />)}
          </g>
          <g className="formation-contours" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <g className="formation-glow" strokeWidth="13" opacity=".45">
              {paths.map(path => <path key={path.id} data-route={path.id} stroke={colors[path.material]} d={path.d} />)}
            </g>
            <g strokeWidth="3.2">
              {paths.map(path => <path key={path.id} data-route={path.id} stroke={colors[path.material]} d={path.d} />)}
            </g>
          </g>
        </>}
      </svg>
      <h1 id="intro-title" className="intro-wordmark" aria-label="RABIO">{'RABIO'.split('').map(letter => <span key={letter} aria-hidden="true">{letter}</span>)}</h1>
      <p className="intro-subtitle">SOFTWARE SOLUTIONS</p>
    </div>
    <div className="intro-bottom"><span>IDEAS INTO IMPACT.</span><span>DESIGNED TO MOVE YOU FORWARD.</span></div>
    <div className="intro-progress" aria-hidden="true" />
  </div>
}
