import { useEffect, useId, useRef } from 'react'
import { RABIO_GEOMETRY } from '../rabio-geometry'

// Read-only contour reuse. This decorative relief never replaces the authentic brand asset.
const silhouette = RABIO_GEOMETRY.paths.filter(path => path.group === 'silhouette').map(path => path.d).join(' ')
const surfaces = RABIO_GEOMETRY.paths.filter(path => path.group === 'internal')
const ceramic = surfaces.filter(path => path.material === 'white').map(path => path.d).join(' ')
const eyeSocket = surfaces.find(path => path.id === 'silver-1')!

/** Exploded metallic layers follow the authentic rabbit profile and circuit geometry. */
export default function EngineeringSculpture({ reduced }: { reduced: boolean }) {
  const root = useRef<HTMLDivElement>(null)
  const id = useId().replaceAll(':', '')
  useEffect(() => {
    const element = root.current
    if (!element || reduced || !window.matchMedia('(hover: hover) and (min-width: 900px)').matches) return
    let frame = 0
    const move = (event: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const rect = element.getBoundingClientRect()
        element.style.setProperty('--sculpture-x', `${((event.clientX - rect.left) / rect.width - .5) * 9}deg`)
        element.style.setProperty('--sculpture-y', `${((event.clientY - rect.top) / rect.height - .5) * -9}deg`)
      })
    }
    const reset = () => { cancelAnimationFrame(frame); element.style.setProperty('--sculpture-x', '0deg'); element.style.setProperty('--sculpture-y', '0deg') }
    element.addEventListener('pointermove', move)
    element.addEventListener('pointerleave', reset)
    return () => { cancelAnimationFrame(frame); element.removeEventListener('pointermove', move); element.removeEventListener('pointerleave', reset); reset() }
  }, [reduced])

  return <div className="engineering-art" ref={root} aria-hidden="true">
    <div className="art-ambient" />
    <svg className="engineering-svg rabbit-relief" viewBox="0 0 700 700" fill="none">
      <defs>
        <path id={`${id}-profile`} d={silhouette} fillRule="evenodd" clipRule="evenodd" />
        <linearGradient id={`${id}-titanium`} x1="270" y1="215" x2="785" y2="1040" gradientUnits="userSpaceOnUse"><stop stopColor="#f2eef9" /><stop offset=".22" stopColor="#9b93ae" /><stop offset=".39" stopColor="#e6e3ef" /><stop offset=".57" stopColor="#777386" /><stop offset=".76" stopColor="#c1b6d4" /><stop offset="1" stopColor="#4d495b" /></linearGradient>
        <linearGradient id={`${id}-ceramic`} x1="385" y1="285" x2="652" y2="1044" gradientUnits="userSpaceOnUse"><stop stopColor="#eeeaf7" /><stop offset=".27" stopColor="#beb8cc" /><stop offset=".45" stopColor="#f5f3fa" /><stop offset=".63" stopColor="#a19aaf" /><stop offset=".83" stopColor="#d3c8e4" /><stop offset="1" stopColor="#8c809f" /></linearGradient>
        <linearGradient id={`${id}-signal`} x1="800" y1="130" x2="720" y2="1110" gradientUnits="userSpaceOnUse"><stop stopColor="#74dfe4" /><stop offset=".35" stopColor="#97b2d6" /><stop offset=".7" stopColor="#b9a3ed" /><stop offset="1" stopColor="#6b6489" /></linearGradient>
        <linearGradient id={`${id}-rim`} x1="115" y1="350" x2="1075" y2="820" gradientUnits="userSpaceOnUse"><stop stopColor="#74dfe4" /><stop offset=".4" stopColor="#b9a3ed" stopOpacity=".2" /><stop offset=".75" stopColor="#d2c0f1" /><stop offset="1" stopColor="#74dfe4" /></linearGradient>
        <linearGradient id={`${id}-depth`} x1="250" y1="250" x2="1040" y2="980" gradientUnits="userSpaceOnUse"><stop stopColor="#676074" /><stop offset=".35" stopColor="#292b38" /><stop offset=".65" stopColor="#4a3c63" /><stop offset="1" stopColor="#233f48" /></linearGradient>
        <radialGradient id={`${id}-shadow`}><stop stopColor="#000" stopOpacity=".65" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx="353" cy="625" rx="238" ry="33" fill={`url(#${id}-shadow)`} />
      <g className="relief-orbits" stroke="#b9a3ed" strokeOpacity=".13" strokeWidth=".75">
        <ellipse cx="355" cy="346" rx="279" ry="274" transform="rotate(-26 355 346)" />
        <path d="M109 501A286 286 0 0 1 500 105M578 187A286 286 0 0 1 208 602" />
      </g>
      <g className="sculpture-body">
        <g transform="translate(41 23) scale(.47)">
          <g transform="rotate(-7 627 627)">
            <use href={`#${id}-profile`} transform="translate(67 51)" fill="#1c1c28" stroke="#b9a3ed" strokeOpacity=".24" strokeWidth="2" />
            <use href={`#${id}-profile`} transform="translate(43 33)" fill={`url(#${id}-depth)`} stroke={`url(#${id}-rim)`} strokeOpacity=".5" strokeWidth="2" />
            <use href={`#${id}-profile`} transform="translate(20 16)" fill={`url(#${id}-depth)`} stroke={`url(#${id}-rim)`} strokeOpacity=".65" strokeWidth="2" />
            <use href={`#${id}-profile`} fill={`url(#${id}-titanium)`} stroke={`url(#${id}-rim)`} strokeWidth="2.5" />
            <path d={eyeSocket.d} fill="#141825" />
            <path d={ceramic} fill={`url(#${id}-ceramic)`} fillRule="evenodd" stroke="#eee8f7" strokeOpacity=".24" strokeWidth="1.2" />
            {surfaces.filter(path => path.material !== 'white').map(path => <path key={path.id} d={path.d} fill={`url(#${id}-signal)`} fillRule="evenodd" stroke="#74dfe4" strokeOpacity=".24" strokeWidth="1.2" />)}
            <path d="M850 800H1027L1100 727M852 844H1110M796 980L912 901" stroke={`url(#${id}-rim)`} strokeWidth="1.5" strokeOpacity=".5" />
          </g>
        </g>
      </g>
      <g stroke="#b9a3ed" strokeOpacity=".23" strokeWidth=".8"><path d="M81 198h18m-9-9v18M587 521h18m-9-9v18" /></g>
    </svg>
  </div>
}
