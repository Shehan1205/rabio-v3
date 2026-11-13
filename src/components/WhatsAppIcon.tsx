// Retains the recognizable WhatsApp glyph used by the legacy site's SiteIcon component.
export default function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 11a9 9 0 0 1-13 9l-6 2 2-6A9 9 0 1 1 21 11 M8 7c-2 3 3 8 6 8l2-2-3-2-1 1-2-2 1-1z" /></svg>
}
