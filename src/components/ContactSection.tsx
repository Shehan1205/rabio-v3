import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { businessContact, emailHref, whatsappHref } from '../contact'
import Brand from './Brand'
import WhatsAppIcon from './WhatsAppIcon'

/* QR destinations */
const WHATSAPP_QR_URL = `https://wa.me/94760604398?text=${encodeURIComponent("Hello Rabio, I'd like to discuss a project.")}`
const FACEBOOK_URL = 'https://www.facebook.com/share/19opU8B2z2/'

/* "How a project starts" */
const projectSteps = [
  { title: 'Tell us your idea', text: 'Share what you have in mind over WhatsApp or email.' },
  { title: 'We plan and design it', text: 'We shape the scope, the flow and the look together.' },
  { title: 'We build and support it', text: 'We build it, launch it and stay on to support it.' },
]

function FacebookIcon({ size = 14 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="#1877F2" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
}

function QrCard({ href, value, label, caption, icon }: { href: string; value: string; label: string; caption: string; icon: React.ReactNode }) {
  return <a className="qr-card" href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
    <span className="qr-frame">
      <QRCodeSVG className="qr-code" value={value} size={116} level="H" bgColor="#f2f1ec" fgColor="#15141b" aria-hidden="true" />
      <span className="qr-logo" aria-hidden="true"><img src="/brand/rabio-logo.png" alt="" width="22" height="22" /></span>
    </span>
    <span className="qr-caption">{icon}{caption}</span>
  </a>
}

export default function ContactSection({ topId = 'home' }: { topId?: string }) {
  return <section className="contact-section" id="contact" aria-labelledby="contact-title" tabIndex={-1}>
    <div className="contact-outline" aria-hidden="true">CONTACT</div>
    <div className="page-width contact-content">
      <div className="kicker technical" data-reveal><span aria-hidden="true" /><h2>THE NEXT CHAPTER STARTS WITH A CONVERSATION</h2></div>
      <div className="contact-editorial" data-reveal>
        <h2 id="contact-title">Your next idea.<br /><em className="serif">Let’s build it.</em></h2>
        <div className="contact-steps">
          <p className="contact-steps-title technical" id="contact-steps-title">HOW A PROJECT STARTS</p>
          <ol aria-labelledby="contact-steps-title">
            {projectSteps.map((step, index) => <li key={step.title}>
              <span className="step-num" aria-hidden="true">0{index + 1}</span>
              <div><strong>{step.title}</strong><p>{step.text}</p></div>
            </li>)}
          </ol>
        </div>
      </div>
      <div className="contact-actions" data-reveal><div className="cta-row"><a className="action action-primary" href={emailHref('A project with Rabio')}><Mail size={18} aria-hidden="true" />Email Inquiry</a></div></div>

      <footer className="refined-footer" aria-label="Rabio site footer">
        <div className="refined-footer-grid"><div className="footer-brand-column"><Brand /><p>Your vision.<br />Engineered into useful software.</p><span><MapPin size={20} aria-hidden="true" />{businessContact.location}</span></div>
          <div className="footer-contact-column"><h3>Start a conversation</h3><a href={whatsappHref('Hello Rabio, I’d like to learn more about your services.')} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={16} />WhatsApp <ArrowUpRight size={13} aria-hidden="true" /></a><a href={businessContact.phoneHref}><Phone size={15} aria-hidden="true" />{businessContact.phone}</a><a href={emailHref('Hello Rabio')}><Mail size={15} aria-hidden="true" /><span>{businessContact.email}</span></a></div>
          <div className="footer-qr-column"><h3>Scan to connect</h3><div className="qr-cards">
            <QrCard href={WHATSAPP_QR_URL} value={WHATSAPP_QR_URL} label="Chat with Rabio on WhatsApp" caption="Chat on WhatsApp" icon={<WhatsAppIcon size={14} />} />
            <QrCard href={FACEBOOK_URL} value={FACEBOOK_URL} label="Open Rabio Software Solutions on Facebook" caption="Follow on Facebook" icon={<FacebookIcon />} />
          </div></div>
        </div>
        <div className="refined-footer-bottom">
          <span className="footer-copyright">© {new Date().getFullYear()} Rabio Software Solutions. All rights reserved.</span>
          <a href={`#${topId}`}>Back to top <ArrowUp size={14} aria-hidden="true" /></a>
        </div>
      </footer>
    </div>
  </section>
}