import { useState } from 'react'
import { ArrowUpRight, ShoppingBag } from 'lucide-react'

export default function StorefrontConcept() {
  const [layer, setLayer] = useState(true)
  return <div className="storefront-presentation" aria-label="Release Zoon E-commerce conceptual clothing storefront">
    <div className="storefront-browser"><span /><span /><span /><p>RELEASE ZOON / STOREFRONT STUDY</p><span className="storefront-concept">CONCEPT</span></div>
    <div className="storefront-nav"><strong>RELEASE<span>ZOON</span></strong><span>Considered clothing.<br />A considered experience.</span><ShoppingBag size={18} aria-hidden="true" /></div>
    <div className="storefront-main"><div className="storefront-copy"><p className="technical">FORM / FABRIC / EVERYDAY</p><h4>Everyday,<br /><em className="serif">considered.</em></h4><p>A storefront vision that lets the clothing speak.</p><span className="storefront-caption">Thoughtful presentation <ArrowUpRight size={15} aria-hidden="true" /></span></div>
      <div className={`garment-stage${layer ? ' garment-stage--layer' : ''}`}>
        <svg viewBox="0 0 220 260" fill="none" aria-hidden="true"><ellipse cx="110" cy="241" rx="63" ry="7" fill="#101113" opacity=".06" />
          {layer ? <><path d="m84 32-41 24-22 110 31 10 17-68-9 119h100l-9-119 17 68 31-10-22-110-41-24z" fill="#b9b2c6" stroke="#9588a7" strokeWidth="1.4" /><path d="m84 32 26 43 26-43-7-9H91z" fill="#ddd6e7" /><path d="m84 32 26 43-25 27-14-62m65-8-26 43 25 27 14-62M110 75v152M76 156H93m34 0h17" stroke="#8c7b9e" strokeWidth="1.4" /><circle cx="115" cy="123" r="2" fill="#867191" /><circle cx="115" cy="151" r="2" fill="#867191" /></> : <><path d="m82 38-48 28-18 58 37 14 18-42-5 131h88l-5-131 18 42 37-14-18-58-48-28q-28 20-56 0Z" fill="#dad5e1" stroke="#a99cb8" strokeWidth="1.5" /><path d="M82 38q28 32 56 0M71 96l-3-38m81 38 3-38M76 217h68" stroke="#afa0ba" strokeWidth="2" /></>}
        </svg><span className="technical">{layer ? 'LAYER STUDY' : 'ESSENTIAL STUDY'}</span>
      </div></div>
    <div className="storefront-bottom"><div role="group" aria-label="Explore illustrative garment studies"><button type="button" aria-pressed={layer} onClick={() => setLayer(true)}>Layers</button><button type="button" aria-pressed={!layer} onClick={() => setLayer(false)}>Essentials</button></div><p>Illustrative garments.<br />No live catalogue or checkout.</p></div>
  </div>
}
