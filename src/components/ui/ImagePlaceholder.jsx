/* ------------------------------------------------------------------
   ImagePlaceholder — renders an image when a source is supplied or a
   labelled fallback when it is not. Supports contain or cover fitting.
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
  fit = 'cover',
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
          'block w-full h-full rounded-lg',
          fit === 'contain' ? 'object-contain' : 'object-cover',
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
