import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react'
import { services } from '../site-data'
import ContactOptions from '../components/ContactOptions'

const icons = ['/icons/web-3d.svg', '/icons/mobile-3d.svg', '/icons/business-3d.svg']

export default function ServicesPage() {
  return <>
    <section className="services-page-intro page-width" id="services-page" aria-labelledby="services-page-title" tabIndex={-1}>
      <a href="/" className="return-link"><ArrowLeft size={16} aria-hidden="true" /> Back to home</a>
      <p className="kicker technical"><span /> OUR SERVICES</p>
      <h1 id="services-page-title">Built around<br /><em className="serif gradient-word">your business.</em></h1>
      <p>Web, mobile, and business systems. Thoughtful digital solutions, shaped around what you actually need.</p>
      <nav className="service-jump-links" aria-label="Service categories">{services.map(service => <a key={service.id} href={`#${service.id}`}>{service.title}<ArrowUpRight size={15} aria-hidden="true" /></a>)}</nav>
    </section>
    <div className="light-panel service-details">{services.map((service, index) => {
      const icon = icons[index]
      return <div className={`service-band service-band--${(index % 3) + 1}`} key={service.id}>
        <section className="service-detail page-width" id={service.id} aria-labelledby={`${service.id}-title`} tabIndex={-1}>
          <div className="service-detail-index technical"><img src={icon} width="64" height="64" alt="" aria-hidden="true" /></div>
          <div><h2 id={`${service.id}-title`}>{service.title}</h2><p>{service.detail}</p><ContactOptions subject={service.title} label="Discuss Your Project" /></div>
          <ul>{service.includes.map(item => <li key={item}><Check size={15} aria-hidden="true" />{item}</li>)}</ul>
        </section>
      </div>
    })}</div>
  </>
}