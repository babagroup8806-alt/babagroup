/* ------------------------------------------------------------------
   Accessible button primitive.
------------------------------------------------------------------ */

import { cn } from '../../lib/utils'

export function Button({
  type = 'button',
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
  children,
  ...props
}) {
  const base =
    'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50'

  const variants = {
    primary:
      'bg-[var(--color-primary)] text-[var(--color-primary-foreground)] hover:bg-[var(--color-primary-hover)] focus-visible:outline-[var(--color-primary)]',
    accent:
      'bg-[var(--color-accent)] text-[var(--color-accent-foreground)] hover:bg-[var(--color-accent-hover)] focus-visible:outline-[var(--color-accent)]',
    outline:
      'border border-[var(--color-border)] bg-transparent text-[var(--color-foreground)] hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-foreground)] focus-visible:outline-[var(--color-accent)]',
    ghost:
      'bg-transparent text-[var(--color-foreground)] hover:bg-[var(--color-muted)] focus-visible:outline-[var(--color-muted)]',
    danger:
      'bg-red-600 text-white hover:bg-red-700 focus-visible:outline-red-600',
  }

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  }

  return (
    <button
      type={type}
      disabled={disabled}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  )
}
