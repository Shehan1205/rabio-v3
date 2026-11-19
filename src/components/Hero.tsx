import { ArrowDown, ArrowUpRight } from 'lucide-react'
import type { RefObject } from 'react'
import './HeroPolish.css'
import './HeroBackground.css'

type Props = { ready: boolean; reduced: boolean; inquiryRef: RefObject<HTMLAnchorElement | null> }

export default function Hero({ ready, inquiryRef }: Props) {
  return <section className={`home-hero${ready ? ' hero-ready' : ''}`} id="home" aria-labelledby="hero-title" tabIndex={-1}>
    <div className="hero-grid page-width">
      <div className="hero-editorial">
        <div className="kicker technical"><span aria-hidden="true" /><h2>INDEPENDENT DIGITAL ENGINEERING STUDIO</h2></div>
        <h1 id="hero-title"><span className="headline-line">Ideas, engineered</span><span className="headline-line">into <em className="serif gradient-word">software.</em></span></h1>
        <p className="hero-description">We design and build websites, applications and business software that turn complex ideas into useful digital experiences.</p>
        <div className="cta-row"><a ref={inquiryRef} className="action action-primary" href="#services">Explore Our Services <ArrowUpRight size={18} aria-hidden="true" /></a><a className="action action-quiet" href="#products">Discover Our Products <ArrowDown size={17} aria-hidden="true" /></a></div>
      </div>
    </div>
    <div className="hero-baseline page-width"><a href="#services" className="technical hero-baseline-link"><span><h1>EXPLORE WHAT WE BUILD</h1></span><ArrowDown size={18} aria-hidden="true" /></a></div>
  </section>
}
