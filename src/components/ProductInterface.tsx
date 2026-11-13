import { useState } from 'react'
import { ArrowRight, Box, CreditCard, Package, PackageCheck, ShoppingBag, Truck } from 'lucide-react'

const stages = [
  { label: 'Order intake', icon: ShoppingBag, title: 'A clear starting point.', copy: 'Bring incoming orders into one clear workflow, ready for the next step.' },
  { label: 'Inventory', icon: Box, title: 'Know what’s ready.', copy: 'Connect each order with stock visibility and inventory coordination.' },
  { label: 'Packing', icon: Package, title: 'Prepared with care.', copy: 'Coordinate picking, packing, and readiness for dispatch.' },
  { label: 'Dispatch', icon: PackageCheck, title: 'Ready to move.', copy: 'Follow the handoff from preparation to shipment.' },
  { label: 'Delivery', icon: Truck, title: 'Keep the journey visible.', copy: 'Connect shipment progress and delivery visibility with the order journey.' },
  { label: 'Payment / COD', icon: CreditCard, title: 'Close the loop.', copy: 'Bring payment and cash-on-delivery workflows into the same planned experience.' },
] as const

export default function ProductInterface() {
  const [selected, setSelected] = useState(2)
  const current = stages[selected]
  return <div className="oms-presentation">
    <div className="operations-concept" aria-label="Interactive Release Zoon OMS interface concept">
      <div className="operations-toolbar"><span><Package size={17} aria-hidden="true" /><strong>release zoon</strong><span> / OMS</span></span><span className="technical">CONCEPT PREVIEW</span></div>
      <div className="operations-body">
        <div className="operations-heading"><p className="technical">THE OPERATION, CONNECTED</p><h4>Orders, in perspective.</h4><p>A planned journey from arrival to completion.</p></div>
        <div className="operations-flow-heading"><span>Order workflow</span><span>Explore a stage <ArrowRight size={12} aria-hidden="true" /></span></div>
        <div className="operations-flow" role="group" aria-label="Explore planned order workflow stages">{stages.map((stage, index) => <button key={stage.label} type="button" className={`operations-stage${selected === index ? ' operations-stage--selected' : ''}`} aria-label={`${stage.label}: planned workflow stage`} aria-pressed={selected === index} onClick={() => setSelected(index)}><stage.icon size={18} strokeWidth={1.5} aria-hidden="true" /><span>{stage.label}</span></button>)}</div>
        <div className="operations-detail" aria-live="polite" aria-atomic="true"><span className="technical">{current.label.toUpperCase()} / PRODUCT VISION</span><strong>{current.title}</strong><p>{current.copy}</p></div>
        <div className="operations-bottom technical"><span>PLANNED EXPERIENCE</span><span>NO LIVE DATA</span></div>
      </div>
    </div>
    <p className="oms-caption technical"><span /> INTERFACE CONCEPT — NOT A LIVE PRODUCT</p>
  </div>
}
