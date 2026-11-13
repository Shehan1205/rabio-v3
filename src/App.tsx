import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import './App.css'
import './HomepageTypography.css'
import './Homepage.css'
import './Refinements.css'
import BrandIntro from './BrandIntro'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ServicesSection from './components/ServicesSection'
import ProductsSection from './components/ProductsSection'
import ProcessSection from './components/ProcessSection'
import ContactSection from './components/ContactSection'
import ServicesPage from './pages/ServicesPage'
import AboutPage from './pages/AboutPage'
import { useSiteMotion } from './hooks/useSiteMotion'
import { useServiceAnchor } from './hooks/useServiceAnchor'

const INTRO_KEY = 'rabio:v3:intro-seen'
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

function App() {
  const reduced = useSyncExternalStore(subscribeMotion, getMotion)
  const [intro, setIntro] = useState(shouldPlayIntro)
  const replayRef = useRef<HTMLButtonElement>(null)
  const inquiryRef = useRef<HTMLAnchorElement>(null)
  const replaying = useRef(false)
  const siteRef = useRef<HTMLDivElement>(null)
  const servicesPage = /^\/services\/?$/.test(window.location.pathname)
  const homePage = window.location.pathname === '/'
  const aboutPage = /^\/about\/?$/.test(window.location.pathname)
  const completeIntro = useCallback(() => {
    setIntro(false)
    requestAnimationFrame(() => (replaying.current ? replayRef.current : inquiryRef.current)?.focus({ preventScroll: true }))
  }, [])

  useSiteMotion(siteRef, !intro, reduced)
  useServiceAnchor(servicesPage && !intro)

  useEffect(() => {
    document.title = servicesPage ? 'Our Services — Rabio Software Solutions' : aboutPage ? 'About Us — Rabio Software Solutions' : 'Rabio Software Solutions — Ideas, engineered into software.'
  }, [servicesPage, aboutPage])

  return <>
    {intro && <BrandIntro onComplete={completeIntro} reduced={reduced} />}
    <div ref={siteRef} className="site" inert={intro}>
      <a className="skip-content" href="#main">Skip to content</a>
      <Navbar servicesPage={servicesPage} aboutPage={aboutPage} ready={!intro} />
      <main id="main" tabIndex={-1}>
        {homePage ? <>
          <Hero ready={!intro} reduced={reduced} inquiryRef={inquiryRef} replayRef={replayRef} replay={() => { replaying.current = true; setIntro(true) }} />
          <ServicesSection />
          <ProductsSection reduced={reduced} />
          <ProcessSection />
        </> : servicesPage ? <ServicesPage /> : aboutPage ? <AboutPage reduced={reduced} /> : <section className="not-found page-width" id="services-page"><p className="technical">404 / A DIFFERENT DIRECTION</p><h1>This page hasn’t<br /><em className="serif">been built.</em></h1><a className="action action-primary" href="/">Back to Rabio ↗</a></section>}
        <ContactSection topId={homePage ? 'home' : aboutPage ? 'about-page' : 'services-page'} />
      </main>
    </div>
  </>
}

export default App
