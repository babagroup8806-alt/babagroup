/* ------------------------------------------------------------------
   Site navbar: logo, navigation, WhatsApp CTA, theme toggle.
------------------------------------------------------------------ */

import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FaBars as MenuIcon, FaTimes as XIcon } from 'react-icons/fa'
import { WhatsAppButton } from '../ui/WhatsAppButton'
import { ThemeToggle } from '../ui/ThemeToggle'
import { ImagePlaceholder } from '../ui/ImagePlaceholder'
import { business } from '../../data/business'
import { cn } from '../../lib/utils'
import launchArtwork from '../../assets/brand/baba-holding.jpeg'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  const isActive = (to) => {
    if (to === '/') return location.pathname === '/'
    return location.pathname.startsWith(to)
  }

  return (
    <nav className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-background)]/95 backdrop-blur supports-[backdrop-blur]:bg-[var(--color-background)]/80">
      <div className="max-w-7xl mx-auto h-16 flex items-center gap-4 px-4 lg:px-8">
        <div className="flex items-center gap-2">
          <span className="sr-only">{business.logoAlt}</span>
          {business.logo.includes('PLACEHOLDER') ? (
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[var(--color-primary)] text-[var(--color-primary-foreground)] font-bold text-sm">
              B
            </div>
          ) : (
            <ImagePlaceholder
              src={launchArtwork}
              label="Baba Group premium row-house launch"
              width={96}
              height={40}
              eager
              className="h-10 w-24 rounded-md"
            />
          )}
          <span className="font-bold text-xl tracking-tight text-[var(--color-foreground)]">
            {business.name}
          </span>
        </div>

        <div className="hidden lg:flex items-center gap-1">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={cn(
                'text-sm font-medium transition-colors hover:text-[var(--color-accent)]',
                isActive(link.to)
                  ? 'text-[var(--color-accent)] font-semibold'
                  : 'text-[var(--color-muted-foreground)]'
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-3">
          <ThemeToggle className="hidden lg:block" />
          <WhatsAppButton
            context=""
            label="WhatsApp"
            variant="outline"
            size="sm"
            className="hidden sm:block"
          />
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label="Toggle menu"
          className="lg:hidden inline-flex items-center rounded-md p-2 text-[var(--color-foreground)] hover:bg-[var(--color-primary-hover)] focus-visible:outline-2 focus-visible:outline-[var(--color-primary)]"
        >
          {open ? <XIcon size={20} /> : <MenuIcon size={20} />}
          <span className="sr-only">Toggle menu</span>
        </button>
      </div>

      {/* Mobile menu panel */}
      {open && (
        <div className="lg:hidden border-t border-[var(--color-border)] bg-[var(--color-background)]">
          <div className="px-4 py-4 space-y-2">
            <ThemeToggle className="w-full justify-start px-0 bg-transparent hover:bg-transparent hover:text-[var(--color-accent)]" />
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={cn(
                  'block px-4 py-3 text-sm font-medium transition-colors rounded-lg',
                  isActive(link.to)
                    ? 'bg-[var(--color-accent)]/10 text-[var(--color-accent)] font-semibold'
                    : 'text-[var(--color-muted-foreground)] hover:bg-[var(--color-muted)]/5 hover:text-[var(--color-foreground)]'
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="px-4 py-3">
              <WhatsAppButton
                context=""
                label="WhatsApp us"
                variant="accent"
                size="md"
                className="w-full"
              />
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
