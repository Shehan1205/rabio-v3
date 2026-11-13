import { ArrowUpRight, Code2, Smartphone, Workflow } from 'lucide-react'
import { services } from '../site-data'

export default function ServicesSection() {
  const icons = [Code2, Smartphone, Workflow]
  return <section className="services-editorial light-panel section-space" id="services" aria-labelledby="services-title" tabIndex={-1}>
    <div className="page-width">
      <div className="section-top technical" data-reveal><span>WHAT WE DO</span><span>THOUGHTFUL BY DESIGN.</span></div>
      <div className="editorial-heading" data-reveal><h2 id="services-title">Complex challenges.<br /><em className="serif">Considered solutions.</em></h2><p>Good software starts with understanding. We bring design and engineering together to build what your business actually needs.</p></div>
      <div className="service-lines">{services.map((service, index) => {
        const Icon = icons[index]
        return <a className="capability-row" key={service.id} href={`/services#${service.id}`} data-reveal>
        <span className="capability-icon"><Icon size={25} strokeWidth={1.4} aria-hidden="true" /></span>
        <div className="capability-title"><h3>{service.title}</h3></div>
        <p>{service.description}</p><ArrowUpRight className="capability-arrow" size={25} strokeWidth={1.3} aria-hidden="true" />
      </a>})}</div>
      <div className="services-footnote technical"><span>BUILT AROUND YOUR BUSINESS.</span><span>THREE DISCIPLINES. ONE CONSIDERED APPROACH.</span></div>
    </div>
  </section>
}
