/* ------------------------------------------------------------------
   WhatsApp button used across the site.
   Opens https://wa.me/<number>?text=<encoded message> in a new tab
   with rel="noopener noreferrer" and tracks a whatsapp_click event.
------------------------------------------------------------------ */

import { useCallback } from 'react'
import { FaWhatsapp as WhatsAppIcon } from 'react-icons/fa'
import { trackWhatsAppClick } from '../../lib/analytics'
import { business } from '../../data/business'
import { cn } from '../../lib/utils'

export function WhatsAppButton({
  context = '',
  label,
  variant = 'primary',
  size = 'md',
  icon = true,
  className = '',
  ...props
}) {
  const message = context
    ? `Hi, I'd like to know more about ${business.name} — ${context}`
    : `Hi, I'd like to know more about ${business.name}`
  const href = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`
  const ariaLabel = label || `Chat on WhatsApp${context ? ` — ${context}` : ''}`

  const handleClick = useCallback(() => {
    trackWhatsAppClick(context)
  }, [context])

  const base =
    'inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50'

  const variants = {
    primary:
      'bg-[#25D366] text-[#ffffff] hover:bg-[#20ba5a] focus-visible:outline-[#25D366]',
    outline:
      'border border-[var(--color-border)] bg-transparent text-[var(--color-foreground)] hover:bg-[var(--color-primary-hover)] hover:text-[var(--color-primary-foreground)] focus-visible:outline-[var(--color-primary)]',
    ghost:
      'bg-transparent text-[var(--color-muted)] hover:text-[var(--color-accent)] focus-visible:outline-[var(--color-accent)]',
  }

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      aria-label={ariaLabel}
      {...props}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      {icon && <WhatsAppIcon size={16} strokeWidth={2} />}
      <span>{label}</span>
    </a>
  )
}
