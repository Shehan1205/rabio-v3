// Verified read-only against E:/Rabio ss v2/src/site-contact.ts, 2026-11-14.
export const businessContact = {
  phone: '076 060 4398', phoneHref: 'tel:+94760604398', whatsappNumber: '94760604398',
  email: 'rabiosoftwaresolutionofficial@gmail.com', location: 'Matale, Sri Lanka',
} as const

export const whatsappHref = (message: string) => `https://wa.me/${businessContact.whatsappNumber}?text=${encodeURIComponent(message)}`
export const emailHref = (subject: string, body = '') => `mailto:${businessContact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
