import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { businessContact, emailHref, whatsappHref } from '../contact'
import Brand from './Brand'
import WhatsAppIcon from './WhatsAppIcon'

export default function ContactSection({ topId = 'home' }: { topId?: string }) {
  return <section className="contact-section" id="contact" aria-labelledby="contact-title" tabIndex={-1}>
    <div className="contact-outline" aria-hidden="true">CONTACT</div>
    <div className="page-width contact-content">
      <p className="kicker technical" data-reveal><span /> THE NEXT CHAPTER STARTS WITH A CONVERSATION</p>
      <div className="contact-editorial" data-reveal><h2 id="contact-title">Your next idea.<br /><em className="serif">Let’s build it.</em></h2><p>A new idea. A complex challenge.<br />A better way forward.<br /><span>We’d love to hear what you have in mind.</span></p></div>
      <div className="contact-actions" data-reveal><div className="cta-row"><a className="action action-primary" href={whatsappHref("Hello Rabio, I'd like to discuss a project.")} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />WhatsApp Message</a><a className="action action-outline" href={emailHref('A project with Rabio')}><Mail size={18} aria-hidden="true" />Email Inquiry</a></div><a className="contact-phone" href={businessContact.phoneHref}><Phone size={16} aria-hidden="true" />{businessContact.phone}</a></div>
      <footer className="refined-footer" aria-label="Rabio site footer">
        <div className="refined-footer-grid"><div className="footer-brand-column"><Brand /><p>Your vision.<br />Engineered into useful software.</p><span><MapPin size={14} aria-hidden="true" />{businessContact.location}</span></div>
          <nav aria-label="Footer navigation"><h3>Explore</h3><a href="/">Home</a><a href="/services">Services</a><a href="/#products">Our Products</a><a href="/about">About Rabio</a><a href="/#process">Our Process</a></nav>
          <div className="footer-contact-column"><h3>Start a conversation</h3><a href={whatsappHref('Hello Rabio, I’d like to learn more about your services.')} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={16} />WhatsApp <ArrowUpRight size={13} aria-hidden="true" /></a><a href={businessContact.phoneHref}><Phone size={15} aria-hidden="true" />{businessContact.phone}</a><a href={emailHref('Hello Rabio')}><Mail size={15} aria-hidden="true" /><span>{businessContact.email}</span></a></div>
        </div>
        <div className="refined-footer-bottom"><span>© {new Date().getFullYear()} Rabio Software Solutions</span><span className="technical">DESIGN WITH INTENT. BUILD WITH CARE.</span><a href={`#${topId}`}>Back to top <ArrowUp size={14} aria-hidden="true" /></a></div>
      </footer>
    </div>
  </section>
}
