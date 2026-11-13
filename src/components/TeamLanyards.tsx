import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { RotateCcw } from 'lucide-react'
import { team } from '../team-data'

type Member = typeof team[number]

function TeamCard({ member, reduced, index }: { member: Member; reduced: boolean; index: number }) {
  const [flipped, setFlipped] = useState(false)
  const hanger = useRef<HTMLDivElement>(null)
  const spring = useRef({ angle: 0, velocity: 0, target: 0, x: 0, pointer: -1, moved: false, frame: 0, time: 0 })

  useEffect(() => {
    const element = hanger.current
    const state = spring.current
    if (reduced) { element?.style.setProperty('--card-angle', '0deg'); state.angle = state.velocity = state.target = 0 }
    return () => { cancelAnimationFrame(state.frame); state.frame = 0; state.pointer = -1 }
  }, [reduced])

  const animate = () => {
    const state = spring.current
    if (state.frame || reduced) return
    state.time = performance.now()
    const step = (time: number) => {
      const delta = Math.min(2, (time - state.time) / 16.667)
      state.time = time
      state.velocity += (state.target - state.angle) * .095 * delta
      state.velocity *= Math.pow(.78, delta)
      state.angle += state.velocity * delta
      hanger.current?.style.setProperty('--card-angle', `${state.angle}deg`)
      if (Math.abs(state.target - state.angle) > .015 || Math.abs(state.velocity) > .015) state.frame = requestAnimationFrame(step)
      else { state.frame = 0; hanger.current?.style.setProperty('--card-angle', `${state.target}deg`) }
    }
    state.frame = requestAnimationFrame(step)
  }
  const start = (event: PointerEvent<HTMLButtonElement>) => {
    const state = spring.current
    state.moved = false
    if (event.button !== 0 || reduced) return
    state.pointer = event.pointerId
    state.x = event.clientX
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  const move = (event: PointerEvent<HTMLButtonElement>) => {
    const state = spring.current
    if (state.pointer !== event.pointerId || reduced) return
    const delta = event.clientX - state.x
    if (Math.abs(delta) > 6) state.moved = true
    state.target = Math.max(-11, Math.min(11, delta * .11))
    animate()
  }
  const release = (event: PointerEvent<HTMLButtonElement>) => {
    const state = spring.current
    if (state.pointer !== event.pointerId) return
    state.pointer = -1
    state.target = 0
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
    animate()
  }

  return <article className="team-member">
    <div className="lanyard-hanger" ref={hanger} style={{ '--rest-angle': `${index % 2 ? 2 : -2}deg` } as CSSProperties}>
      <div className="lanyard-strap" aria-hidden="true"><span>RABIO</span></div><div className="lanyard-clip" aria-hidden="true" />
      <button type="button" className={`team-card${flipped ? ' team-card--flipped' : ''}`} aria-label={`Turn ${member.name}’s card. ${member.role}.`} aria-describedby="team-card-help" aria-pressed={flipped} onPointerDown={start} onPointerMove={move} onPointerUp={release} onPointerCancel={release}
        onClick={() => { if (spring.current.moved) { spring.current.moved = false; return } setFlipped(!flipped) }}>
        <span className="team-card-inner"><span className="team-card-front" aria-hidden={flipped}><span className="team-card-brand technical">RABIO / ENGINEERING</span><img src={member.photo} width="560" height="700" loading="lazy" decoding="async" alt={`Portrait of ${member.name}`} draggable={false} /><span className="team-card-caption"><strong>{member.name}</strong><span>{member.role}</span></span></span><span className="team-card-back" aria-hidden={!flipped}><img src="/brand/rabio-logo.png" width="86" height="86" alt="" /><span className="technical">RABIO SOFTWARE SOLUTIONS</span><strong>{member.name}</strong><span>{member.role}</span><span className="card-back-note">Thoughtful design.<br />Purposeful engineering.</span></span></span>
      </button>
    </div>
    <p className="team-card-hint"><RotateCcw size={12} aria-hidden="true" />Tap to turn · Drag to move</p>
  </article>
}

export default function TeamLanyards({ reduced }: { reduced: boolean }) {
  return <><p className="team-help" id="team-card-help">Turn a card with a click, tap, Enter or Space. Drag horizontally for gentle hanging motion.</p><div className="team-lanyards">{team.map((member, index) => <TeamCard key={member.id} member={member} index={index} reduced={reduced} />)}</div></>
}
