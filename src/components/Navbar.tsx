import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Brand from './Brand'

const links = [
  { id: 'home', label: 'Home' }, { id: 'services', label: 'Services' },
  { id: 'products', label: 'Products' }, { id: 'about', label: 'About' },
] as const

export default function Navbar({ servicesPage, aboutPage = false, ready }: { servicesPage: boolean; aboutPage?: boolean; ready: boolean }) {
  const homePage = window.location.pathname === '/'
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(servicesPage ? 'services' : aboutPage ? 'about' : homePage ? 'home' : '')
  const toggle = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!homePage || !ready) return
    let frame = 0
    const update = () => {
      frame = 0
      const ids = ['home', 'services', 'products', 'process', 'contact']
      let current = 'home'
      for (const id of ids) {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= window.innerHeight * .38) current = id
      }
      setActive(current)
    }
    const scroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', scroll, { passive: true })
    window.addEventListener('resize', scroll)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', scroll); window.removeEventListener('resize', scroll) }
  }, [homePage, ready])

  useEffect(() => {
    if (!open) return
    const keyboard = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus() }
    }
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 801px)')
    const resize = () => { if (desktop.matches) setOpen(false) }
    window.addEventListener('keydown', keyboard)
    window.addEventListener('pointerdown', outside)
    desktop.addEventListener('change', resize)
    return () => { window.removeEventListener('keydown', keyboard); window.removeEventListener('pointerdown', outside); desktop.removeEventListener('change', resize) }
  }, [open])

  return <header ref={header} className="site-nav">
    <div className="nav-inner page-width">
      <Brand />
      <button ref={toggle} className="nav-toggle" type="button" aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'}{open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
      </button>
      <nav id="site-navigation" className={`nav-links${open ? ' nav-links--open' : ''}`} aria-label="Main navigation">
        {links.map(link => <a key={link.id} href={link.id === 'about' ? '/about' : homePage ? `#${link.id}` : (link.id === 'services' ? '/services' : `/#${link.id}`)}
          aria-current={active === link.id ? (!homePage ? 'page' : 'location') : undefined} onClick={() => setOpen(false)}>{link.label}</a>)}
        <a className="nav-inquiry" href={homePage ? '#contact' : '/#contact'} aria-current={active === 'contact' ? 'location' : undefined} onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={17} aria-hidden="true" /></a>
      </nav>
    </div>
  </header>
}
