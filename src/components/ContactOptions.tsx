import { useEffect, useId, useRef } from 'react'
import { ArrowUpRight, Mail, Phone, X } from 'lucide-react'
import { businessContact, emailHref, whatsappHref } from '../contact'
import WhatsAppIcon from './WhatsAppIcon'

export default function ContactOptions({ subject = 'A project with Rabio', label = 'Discuss Your Project', className = 'discuss-project' }: { subject?: string; label?: string; className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const oldOverflow = useRef<string | null>(null)
  const title = useId()
  const restoreScroll = () => {
    if (oldOverflow.current !== null) {
      document.documentElement.style.overflow = oldOverflow.current
      oldOverflow.current = null
    }
  }
  useEffect(() => () => {
    if (oldOverflow.current !== null) document.documentElement.style.overflow = oldOverflow.current
  }, [])

  return <>
    <button type="button" ref={trigger} className={className} aria-haspopup="dialog" onClick={() => {
      dialog.current?.showModal()
      oldOverflow.current = document.documentElement.style.overflow
      document.documentElement.style.overflow = 'hidden'
      dialog.current?.querySelector<HTMLAnchorElement>('a')?.focus()
    }}>{label}<ArrowUpRight size={17} aria-hidden="true" /></button>
    <dialog ref={dialog} className="contact-dialog" aria-labelledby={title} onClose={() => { restoreScroll(); trigger.current?.focus({ preventScroll: true }) }} onKeyDown={event => {
      if (event.key !== 'Tab') return
      const controls = event.currentTarget.querySelectorAll<HTMLElement>('button,a[href]')
      const first = controls[0], last = controls[controls.length - 1]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
    }} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
      <div className="contact-dialog-content">
        <button className="dialog-close" type="button" aria-label="Close contact options" onClick={() => dialog.current?.close()}><X size={19} /></button>
        <p className="technical">START A CONVERSATION</p><h2 id={title}>Let’s discuss<br /><em className="serif">your project.</em></h2><p className="dialog-intro">Choose the way that works for you.</p>
        <div className="contact-option-list">
          <a href={businessContact.phoneHref}><Phone size={20} aria-hidden="true" /><span>Mobile Call<small>{businessContact.phone}</small></span><ArrowUpRight size={17} aria-hidden="true" /></a>
          <a href={whatsappHref(`Hello Rabio, I'd like to discuss ${subject}.`)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={21} /><span>WhatsApp<small>Send a message about your project</small></span><ArrowUpRight size={17} aria-hidden="true" /></a>
          <a href={emailHref(subject, 'Hello Rabio,\n\nAbout my project:\n')}><Mail size={20} aria-hidden="true" /><span>Email<small>{businessContact.email}</small></span><ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
      </div>
    </dialog>
  </>
}
