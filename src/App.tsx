import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import './App.css'
import BrandIntro from './BrandIntro'

const INTRO_KEY = 'rabio:v3:intro-seen'
const logo = '/brand/rabio-logo.png'
const inquiry = 'mailto:rabiosoftwaresolutionofficial@gmail.com?subject=Let%E2%80%99s%20build%20something%20%E2%80%94%20Project%20inquiry'
const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
const subscribeMotion = (notify: () => void) => {
  motionQuery.addEventListener('change', notify)
  return () => motionQuery.removeEventListener('change', notify)
}
const getMotion = () => motionQuery.matches

function shouldPlayIntro() {
  try { return sessionStorage.getItem(INTRO_KEY) !== 'true' }
  catch { return true }
}

function Arrow() {
  return <span aria-hidden="true" className="arrow">↗</span>
}

function Brand({ footer = false }: { footer?: boolean }) {
  return <a className={`brand${footer ? ' brand--footer' : ''}`} href="#home" aria-label="Rabio Software Solutions — Home">
    <img src={logo} width="44" height="44" alt="" />
    <span>RABIO<small>SOFTWARE SOLUTIONS</small></span>
  </a>
}

const services = [
  { title: 'Web experiences', description: 'Fast, considered websites and web applications that make your business feel as good as it works.', tags: 'WEBSITES / WEB APPLICATIONS', number: '01' },
  { title: 'Business software', description: 'Purpose-built systems that simplify operations, connect your workflows, and give your team room to grow.', tags: 'CUSTOM SYSTEMS / AUTOMATION', number: '02' },
  { title: 'Mobile applications', description: 'Intuitive mobile experiences, shaped around the people who use them and the problems they need to solve.', tags: 'MOBILE APPS / PRODUCT DEVELOPMENT', number: '03' },
]

// Integration boundary: replace the section contents with the existing Services Carousel.
function ServicesSection() {
  return <section className="services section-light" id="services" aria-labelledby="services-title" data-integration="services-carousel">
    <div className="section-heading"><p className="eyebrow"><span className="small-cross" aria-hidden="true">+</span> WHAT WE DO</p><span className="section-index">01 / CAPABILITIES</span></div>
    <div className="services-intro"><h2 id="services-title">Complex challenges.<br /><span className="serif">Considered solutions.</span></h2><p>Good software starts with understanding.<br />We bring strategy, design, and engineering together to build what your business actually needs.</p></div>
    <div className="service-list">{services.map(service => <a className="service-row" href={`${inquiry}&body=${encodeURIComponent(`I'm interested in ${service.title.toLowerCase()}.\n\nAbout my project:\n`)}`} key={service.number}>
      <span className="service-number">{service.number}</span><div><h3>{service.title}</h3><span className="service-tags">{service.tags}</span></div><p>{service.description}</p><span className="service-arrow" aria-hidden="true">↗</span>
    </a>)}</div>
  </section>
}

// Illustrative concept only: no customer data, fabricated metrics, or live product claims.
function ProductPreview() {
  return <div className="product-stage" role="img" aria-label="Illustrative Release Zoon order management interface. In development; final product may differ.">
    <div className="product-orbit" />
    <div className="product-window" aria-hidden="true">
      <div className="product-sidebar"><strong><span className="zoon-symbol">z</span> release zoon</strong><span className="workspace-label">WORKSPACE</span><span className="mock-nav active">▦ <span>Overview</span></span><span className="mock-nav">≡ <span>Orders</span></span><span className="mock-nav">□ <span>Products</span></span><span className="mock-nav">◉ <span>Customers</span></span><div className="mock-sidebar-bottom">RZ <span>Your workspace</span></div></div>
      <div className="product-content"><div className="mock-topbar"><span>Workspace <span>/ Overview</span></span><span className="mock-avatar">R</span></div><div className="mock-heading"><div><span className="mock-eyebrow">A CLEARER VIEW</span><h4>Everything, in order.</h4><p>A little less busywork. A lot more clarity.</p></div><span className="mock-add">+ New order</span></div>
        <div className="mock-summary"><div><span>Orders</span><strong>One place.</strong><small>From placed to fulfilled</small></div><div><span>Workflow</span><strong>In sync.</strong><small>Every step connected</small></div><div><span>Your business</span><strong>In focus.</strong><small>The details that matter</small></div></div>
        <div className="mock-orders"><div className="mock-table-title"><strong>Order activity</strong><span>Concept preview ↗</span></div><div className="mock-table-head"><span>ORDER</span><span>WORKFLOW</span><span>STATUS</span></div>{[['Order received', 'Review details', 'New'], ['Getting ready', 'Prepare for dispatch', 'Processing'], ['On its way', 'Track fulfilment', 'Dispatched']].map(row => <div className="mock-table-row" key={row[0]}><span><i />{row[0]}</span><span>{row[1]}</span><span className="mock-status">{row[2]}</span></div>)}</div>
      </div>
    </div>
    <span className="concept-label">INTERFACE CONCEPT / NOT A LIVE PRODUCT</span>
  </div>
}

function App() {
  const reduced = useSyncExternalStore(subscribeMotion, getMotion)
  const [intro, setIntro] = useState(shouldPlayIntro)
  const [menuOpen, setMenuOpen] = useState(false)
  const replayRef = useRef<HTMLButtonElement>(null)
  const inquiryRef = useRef<HTMLAnchorElement>(null)
  const menuRef = useRef<HTMLButtonElement>(null)
  const replaying = useRef(false)
  const completeIntro = useCallback(() => {
    setIntro(false)
    requestAnimationFrame(() => (replaying.current ? replayRef.current : inquiryRef.current)?.focus({ preventScroll: true }))
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setMenuOpen(false); menuRef.current?.focus() }
    }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [menuOpen])

  return <>
    {intro && <BrandIntro onComplete={completeIntro} reduced={reduced} />}
    <div className="site" inert={intro}>
      <a className="skip-content" href="#main">Skip to content</a>
      <header className="site-header" id="home"><Brand /><button ref={menuRef} className="menu-toggle" aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close −' : 'Menu +'}</button><nav id="main-navigation" className={menuOpen ? 'navigation is-open' : 'navigation'} aria-label="Main navigation" onClick={() => setMenuOpen(false)}><a href="#work">Selected work</a><a href="#services">What we do</a><a href="#studio">The studio</a><a className="nav-contact" href="#contact">Let’s talk <Arrow /></a></nav></header>
      <main id="main" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-topline"><p className="eyebrow"><span className="status-dot" /> INDEPENDENT THINKING. PURPOSEFUL SOFTWARE.</p><span className="hero-coordinate">STRATEGY × DESIGN × TECHNOLOGY</span></div>
          <div className="hero-copy"><h1 id="hero-title">Ambitious ideas.<br />Beautifully <span className="serif">built.</span></h1><p>We turn complex challenges into clear, meaningful<br className="desktop-break" /> digital experiences. Software with purpose.<br className="desktop-break" /> Design with a point of view.</p><div className="hero-actions"><a ref={inquiryRef} className="button button-light" href="#contact">Start a project <Arrow /></a><a className="text-link" href="#work">Explore our work <span aria-hidden="true">↓</span></a></div></div>
          <div className="hero-art" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" /><div className="art-axis" /><span className="art-cross art-cross-one">+</span><span className="art-cross art-cross-two">+</span><img src={logo} width="1280" height="1280" fetchPriority="high" alt="" /><span className="art-caption">THE INSTINCT TO THINK FORWARD.</span></div>
          <div className="hero-bottom"><span>BUILT WITH INTENTION. MADE FOR WHAT’S NEXT.</span><a href="#services">SCROLL TO DISCOVER <span aria-hidden="true">↓</span></a><button ref={replayRef} className="replay" onClick={() => { replaying.current = true; setIntro(true) }}><span aria-hidden="true">↻</span> Replay intro</button></div>
        </section>
        <ServicesSection />
        <section className="work section-light" id="work" aria-labelledby="work-title">
          <div className="section-heading"><p className="eyebrow"><span className="small-cross" aria-hidden="true">+</span> FROM THE WORKBENCH</p><span className="section-index">02 / SELECTED WORK</span></div>
          <div className="work-heading"><h2 id="work-title">Ideas taking <span className="serif">shape.</span></h2><p>A look at what we’re building next.</p></div>
          <ProductPreview />
          <div className="project-caption"><div><div className="project-name"><h3>Release Zoon <span>OMS</span></h3><span className="development-badge"><i /> In development</span></div><p>Bringing order to the everyday. An order management system in the making.</p></div><a className="project-link" href={`${inquiry}&body=I%27d%20like%20to%20learn%20about%20Release%20Zoon%20OMS.`} aria-label="Ask about Release Zoon OMS"><Arrow /></a></div><div className="project-meta"><span>BUSINESS SOFTWARE / PRODUCT DESIGN & DEVELOPMENT</span><span>EARLY PREVIEW — NOT YET RELEASED</span></div>
        </section>
        <section className="studio" id="studio" aria-labelledby="studio-title" data-integration="team-lanyards"><div className="section-heading"><p className="eyebrow"><span className="small-cross" aria-hidden="true">+</span> THE WAY WE THINK</p><span className="section-index">03 / THE STUDIO</span></div><div className="studio-grid"><h2 id="studio-title">Small details.<br /><span className="serif">Bigger possibilities.</span></h2><div><p>We’re Rabio Software Solutions. We build websites, applications, and business software with a simple belief: technology should make things clearer, easier, and more useful.</p><p>From the first conversation to the final interaction, we care about how it works. And how it feels.</p><a className="text-link" href="#contact">Meet your next creative partners <Arrow /></a></div></div><div className="studio-principles" data-integration="technology-stack"><span>01 / THINK WITH PURPOSE</span><span>02 / BUILD WITH CARE</span><span>03 / KEEP MOVING FORWARD</span></div></section>
        <section className="contact section-light" id="contact" aria-labelledby="contact-title"><p className="eyebrow"><span className="status-dot" /> THE NEXT CHAPTER STARTS HERE</p><div className="contact-heading"><h2 id="contact-title">Have something<br /><span className="serif">in mind?</span></h2><a href={inquiry} className="contact-arrow" aria-label="Email Rabio to discuss your project"><Arrow /></a></div><div className="contact-bottom"><p>A new idea. A complex challenge. A better way forward.<br />We’d love to hear about it.</p><a className="contact-email" href={inquiry}>Let’s start a conversation <Arrow /></a></div></section>
      </main>
      <footer className="footer"><Brand footer /><p>Thoughtfully designed. Purposefully built.</p><span>© {new Date().getFullYear()} Rabio Software Solutions</span><a href="#home">Back to top ↑</a></footer>
    </div>
  </>
}

export default App
