/* ------------------------------------------------------------------
   Floating WhatsApp button (bottom-right, #25D366) shown on every page.
------------------------------------------------------------------ */

import { WhatsAppButton } from '../ui/WhatsAppButton'
export function FloatingWhatsApp({ context = '' }) {
  return (
    <WhatsAppButton
      context={context}
      label="WhatsApp"
      variant="primary"
      size="lg"
      icon
      className="fixed bottom-6 right-6 z-50 shadow-lg"
      aria-label="Chat with Baba Constructions and Developers on WhatsApp"
    />
  )
}
