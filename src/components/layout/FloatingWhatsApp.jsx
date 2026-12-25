/* ------------------------------------------------------------------
   Floating WhatsApp button (bottom-right, #25D366) shown on every page.
------------------------------------------------------------------ */

import { WhatsAppButton } from '../ui/WhatsAppButton'
import { business } from '../../data/business'
export function FloatingWhatsApp({ context = '' }) {
  return (
    <WhatsAppButton
      context={context}
      label="WhatsApp"
      variant="primary"
      size="lg"
      icon
      className="fixed bottom-6 right-6 z-50 shadow-lg"
      aria-label={`Chat with ${business.name} on WhatsApp`}
    />
  )
}
