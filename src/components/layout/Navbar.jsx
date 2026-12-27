/* ------------------------------------------------------------------
   Site navbar: logo, navigation, WhatsApp CTA, theme toggle.
------------------------------------------------------------------ */

import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  FaBars as MenuIcon,
  FaEnvelope as EmailIcon,
  FaPhoneAlt as PhoneIcon,
  FaTimes as XIcon,
} from 'react-icons/fa'
import { WhatsAppButton } from '../ui/WhatsAppButton'
import { ThemeToggle } from '../ui/ThemeToggle'
import { business } from '../../data/business'
import { cn } from '../../lib/utils'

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
    <nav className="sticky top-0 z-40 border-b border-white/10 bg-[var(--color-primary)]/95 text-white shadow-lg shadow-[#071826]/10 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center gap-5 px-4 lg:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-2" aria-label={`${business.name} home`}>
          <img
            src={business.logo}
            alt={business.logoAlt}
            width="60"
            height="48"
            className="h-12 w-[60px] shrink-0 rounded-lg bg-white p-0.5 object-contain"
          />
          <span className="text-sm font-bold tracking-wide text-white sm:hidden">
            {business.name}
          </span>
          <span className="hidden text-base font-bold tracking-wide text-white md:inline xl:text-lg">
            {business.name}
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              aria-current={isActive(link.to) ? 'page' : undefined}
              className={cn(
                'rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-white/5 hover:text-[var(--color-accent-on-primary)]',
                isActive(link.to)
                  ? 'bg-white/5 text-[var(--color-accent-on-primary)] font-semibold'
                  : 'text-white/80'
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="ml-auto hidden flex-col gap-1 border-l border-white/15 pl-4 text-xs xl:flex">
          <a
            href={`tel:${business.phone}`}
            className="inline-flex items-center gap-2 text-white/80 transition-colors hover:text-[var(--color-accent-on-primary)]"
          >
            <PhoneIcon aria-hidden="true" size={11} />
            {business.phone}
          </a>
          <a
            href={`mailto:${business.email}`}
            className="inline-flex items-center gap-2 text-white/80 transition-colors hover:text-[var(--color-accent-on-primary)]"
          >
            <EmailIcon aria-hidden="true" size={11} />
            {business.email}
          </a>
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle className="hidden lg:block" />
          <WhatsAppButton
            context=""
            label="WhatsApp"
            variant="accent"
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
          className="lg:hidden inline-flex items-center rounded-md p-2 text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
        >
          {open ? <XIcon size={20} /> : <MenuIcon size={20} />}
          <span className="sr-only">Toggle menu</span>
        </button>
      </div>

      {/* Mobile menu panel */}
      {open && (
        <div className="lg:hidden border-t border-white/10 bg-[var(--color-primary)]">
          <div className="px-4 py-4 space-y-2">
            <ThemeToggle className="w-full justify-start bg-white/10 text-white hover:bg-white/20" />
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={cn(
                  'block rounded-md px-4 py-3 text-sm font-medium transition-colors',
                  isActive(link.to)
                    ? 'bg-white/10 text-[var(--color-accent-on-primary)] font-semibold'
                    : 'text-white/80 hover:bg-white/5 hover:text-white'
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="mx-4 space-y-3 rounded-lg border border-white/10 bg-white/5 px-4 py-3">
              <a
                href={`tel:${business.phone}`}
                className="flex items-center gap-3 text-sm text-white/85 transition-colors hover:text-[var(--color-accent-on-primary)]"
              >
                <PhoneIcon aria-hidden="true" />
                {business.phone}
              </a>
              <a
                href={`mailto:${business.email}`}
                className="flex items-center gap-3 text-sm text-white/85 transition-colors hover:text-[var(--color-accent-on-primary)]"
              >
                <EmailIcon aria-hidden="true" />
                {business.email}
              </a>
            </div>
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
