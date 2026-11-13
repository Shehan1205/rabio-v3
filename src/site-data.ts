import { businessContact, whatsappHref } from './contact'

export const contactEmail = businessContact.email
export const inquiryHref = `mailto:${contactEmail}?subject=${encodeURIComponent('Let’s build something — Project inquiry')}`

export const services = [
  {
    id: 'web-applications', number: '01', title: 'Web Applications',
    label: 'WEBSITES / WEB APPS / E-COMMERCE / PLATFORMS / PORTFOLIOS',
    description: 'Websites and web applications, shaped around your business.',
    includes: ['Business websites', 'Web applications', 'E-commerce websites', 'Online platforms', 'Portfolios'],
    detail: 'From a considered online presence to a platform that powers your business. We bring clear interfaces, responsive engineering, and purposeful functionality together.',
  },
  {
    id: 'mobile-applications', number: '02', title: 'Mobile Applications',
    label: 'ANDROID / iOS / CROSS-PLATFORM / BUSINESS APPS',
    description: 'Useful mobile experiences for your customers and your team.',
    includes: ['Android applications', 'iOS applications', 'Cross-platform apps', 'Mobile business solutions'],
    detail: 'Practical applications for your customers and your team. We shape the experience around how people actually work, with the platform and integrations agreed to suit your project.',
  },
  {
    id: 'business-systems', number: '03', title: 'Business Systems',
    label: 'OMS / POS / INVENTORY / AUTOMATION / INTERNAL SYSTEMS',
    description: 'Connected tools that simplify operations and everyday decisions.',
    includes: ['Order Management Systems (OMS)', 'Point of Sale (POS)', 'Inventory management', 'Custom business automation', 'Internal management systems'],
    detail: 'Software shaped around the way your business operates. We map the workflow, connect the right information, and build tools that make everyday decisions and operations easier.',
  },
] as const

export type Product = {
  id: string
  name: string
  category: string
  shortLabel: string
  description: string
  inquiry: string
  requestLabel: string
  status: 'IN DEVELOPMENT' | 'CONCEPT PREVIEW'
  note: string
  kind: 'oms' | 'storefront'
}

export const products: readonly Product[] = [{
  id: 'release-zoon', name: 'Release Zoon', shortLabel: 'OMS', category: 'ORDER MANAGEMENT SYSTEM',
  description: 'An end-to-end order management vision connecting order intake, inventory, packing, dispatch, shipment progress, delivery visibility, and payment / COD workflows.',
  inquiry: whatsappHref("Hello Rabio, I'm interested in Release Zoon OMS. Could we discuss the product vision and my business requirements?"),
  requestLabel: 'Request OMS', status: 'IN DEVELOPMENT', kind: 'oms',
  note: 'In development. The interface shows the intended experience, not a live operational system.',
}, {
  id: 'release-zoon-ecommerce', name: 'Release Zoon', shortLabel: 'E-commerce', category: 'CLOTHING E-COMMERCE WEBSITE', kind: 'storefront',
  status: 'CONCEPT PREVIEW',
  description: 'A clothing-store website concept with thoughtful product presentation, clear navigation, responsive layouts, and a considered shopping journey.',
  note: 'Conceptual presentation. Storefront source, completed functionality, and production status are pending verification.',
  requestLabel: 'Request E-commerce Website',
  inquiry: whatsappHref("Hello Rabio, I'm interested in a Release Zoon E-commerce website. Could we discuss a clothing storefront and the shopping experience I need?"),
}]
