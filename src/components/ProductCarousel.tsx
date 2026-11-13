import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { Product } from '../site-data'
import ProductInterface from './ProductInterface'
import StorefrontConcept from './StorefrontConcept'
import WhatsAppIcon from './WhatsAppIcon'

type Props = { items: readonly Product[]; reduced: boolean }

export default function ProductCarousel({ items, reduced }: Props) {
  const track = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const activeIndex = useRef(0)
  const destination = useRef<number | null>(null)
  const drag = useRef<{ x: number; scroll: number; pointer: number } | null>(null)
  const moved = useRef(false)
  const frame = useRef(0)
  const total = items.length

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  useEffect(() => {
    const element = track.current
    if (!element || !('ResizeObserver' in window)) return
    const observer = new ResizeObserver(() => {
      if (!drag.current) element.scrollTo({ left: activeIndex.current * element.clientWidth, behavior: 'instant' })
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [total])

  const goTo = (next: number) => {
    const element = track.current
    if (!element || !total) return
    const clamped = Math.max(0, Math.min(total - 1, next))
    activeIndex.current = clamped
    destination.current = clamped
    element.scrollTo({ left: clamped * element.clientWidth, behavior: reduced ? 'instant' : 'smooth' })
    setIndex(clamped)
  }
  const keyboard = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return
    if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
      event.preventDefault()
      goTo(event.key === 'Home' ? 0 : event.key === 'End' ? total - 1 : index + (event.key === 'ArrowRight' ? 1 : -1))
    }
  }
  const start = (event: PointerEvent<HTMLDivElement>) => {
    moved.current = false
    if (event.button !== 0 || (event.target instanceof Element && event.target.closest('a,button'))) return
    const element = event.currentTarget
    destination.current = null
    drag.current = { x: event.clientX, scroll: element.scrollLeft, pointer: event.pointerId }
    element.setPointerCapture(event.pointerId)
    element.classList.add('is-dragging')
  }
  const move = (event: PointerEvent<HTMLDivElement>) => {
    const active = drag.current
    if (!active || active.pointer !== event.pointerId) return
    const delta = event.clientX - active.x
    if (Math.abs(delta) > 6) moved.current = true
    if (total > 1) event.currentTarget.scrollLeft = active.scroll - delta
    else event.currentTarget.style.setProperty('--product-drag', `${Math.max(-24, Math.min(24, delta * .12))}px`)
  }
  const end = (event: PointerEvent<HTMLDivElement>, cancelled = false) => {
    const active = drag.current
    if (!active || active.pointer !== event.pointerId) return
    const element = event.currentTarget
    const delta = event.clientX - active.x
    element.classList.remove('is-dragging')
    element.style.setProperty('--product-drag', '0px')
    drag.current = null
    if (element.hasPointerCapture(event.pointerId)) element.releasePointerCapture(event.pointerId)
    if (total > 1) goTo(cancelled ? index : Math.abs(delta) > 45 ? index + (delta < 0 ? 1 : -1) : index)
  }

  if (!total) return null
  return <div className="product-carousel" role="region" aria-roledescription="carousel" aria-label="Rabio products">
    <div ref={track} className="product-track" tabIndex={0} aria-label="Product slides. Use left and right arrow keys to navigate." onKeyDown={keyboard}
      onPointerDown={start} onPointerMove={move} onPointerUp={event => end(event)} onPointerCancel={event => end(event, true)}
      onClickCapture={event => { if (moved.current) { event.preventDefault(); event.stopPropagation(); moved.current = false } }}
      onScroll={() => {
        cancelAnimationFrame(frame.current)
        frame.current = requestAnimationFrame(() => {
          const element = track.current
          if (element && !drag.current) {
            if (destination.current !== null) {
              if (Math.abs(element.scrollLeft - destination.current * element.clientWidth) > 2) return
              destination.current = null
            }
            activeIndex.current = Math.max(0, Math.min(total - 1, Math.round(element.scrollLeft / element.clientWidth)))
            setIndex(activeIndex.current)
          }
        })
      }}>
      {items.map((product, position) => <article key={product.id} className="product-slide" role="group" aria-roledescription="slide" aria-label={`${position + 1} of ${total}: ${product.name} ${product.shortLabel}`} inert={position !== index}>
        <div className="product-story">
          <p className="development-label technical"><span /> {product.status}</p>
          <h3>{product.name}<span className="product-oms">{product.shortLabel}</span></h3>
          <p className="technical product-category">{product.category}</p>
          <p className="product-description">{product.description}</p>
          <p className="product-development-note">{product.note}</p>
          <a className="product-request" href={product.inquiry} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />{product.requestLabel}</a>
        </div>
        {product.kind === 'oms' ? <ProductInterface /> : <StorefrontConcept />}
      </article>)}
    </div>
    <div className="carousel-baseline">
      <span className="technical carousel-caption">DRAG OR SWIPE TO EXPLORE</span>
      <div className="carousel-pagination" role="group" aria-label="Choose a product">{items.map((product, position) => <button type="button" key={product.id} aria-label={`Show ${product.name} ${product.shortLabel}`} aria-current={index === position ? 'true' : undefined} onClick={() => goTo(position)}><span className="pagination-line" /><span className="technical">{String(position + 1).padStart(2, '0')}</span></button>)}</div>
      <div className="carousel-controls"><span className="technical" aria-live="polite" aria-atomic="true">{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span><button type="button" aria-label="Previous product" disabled={index === 0} onClick={() => goTo(index - 1)}><ArrowLeft size={18} aria-hidden="true" /></button><button type="button" aria-label="Next product" disabled={index >= total - 1} onClick={() => goTo(index + 1)}><ArrowRight size={18} aria-hidden="true" /></button></div>
    </div>
  </div>
}
