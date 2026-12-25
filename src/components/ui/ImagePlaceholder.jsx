/* ------------------------------------------------------------------
   ImagePlaceholder — renders a clearly-labelled placeholder image
   when real photos are not yet available. Never presented as our own
   work. Accepts an optional real `src`; when provided it renders a
   normal lazy-loaded img.
------------------------------------------------------------------ */

import { FaImage as ImageIcon } from 'react-icons/fa'
import { cn } from '../../lib/utils'

export function ImagePlaceholder({
  src,
  label = '[Placeholder image — replace with a real photo]',
  alt = '',
  width,
  height,
  className = '',
  eager = false,
}) {
  // If a real src is given, render a proper (lazy-loaded) image.
  if (src) {
    return (
      <img
        src={src}
        alt={alt || label}
        width={width}
        height={height}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={cn(
          'block w-full h-full object-cover rounded-lg',
          eager ? '' : '',
          className
        )}
      />
    )
  }

  // No real image: show a labelled placeholder SVG.
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        'flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-[var(--color-border)] bg-[var(--color-muted-foreground)]/10 text-[var(--color-muted)] text-xs font-medium',
        className
      )}
      style={{
        minHeight: height || 240,
        width: width || '100%',
      }}
    >
      <ImageIcon size={32} strokeWidth={1.5} />
      <p className="leading-none">{label}</p>
    </div>
  )
}
