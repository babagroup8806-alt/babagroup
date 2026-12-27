/* ------------------------------------------------------------------
   Site footer: WhatsApp CTA, contact details, quick links,
   business contact and registration details.
------------------------------------------------------------------ */

import { Link } from 'react-router-dom'
import { FaFacebookF, FaInstagram } from 'react-icons/fa'
import { WhatsAppButton } from '../ui/WhatsAppButton'
import { business } from '../../data/business'

const footerLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
  { label: 'Privacy Policy', to: '/privacy' },
]

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-primary)] text-[var(--color-primary-foreground)]">
      <div className="px-4 py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* WhatsApp CTA column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <img
                src={business.logo}
                alt={business.logoAlt}
                width="72"
                height="54"
                className="h-12 w-16 rounded-md bg-white object-contain"
              />
              <span className="font-bold text-xl tracking-tight">
                {business.name}
              </span>
            </div>
            <p className="mt-2 text-white/75 text-sm leading-relaxed">
              {business.description}. Serving {business.serviceAreas.join(', ')}.
            </p>
            <WhatsAppButton
              context=""
              label="Chat on WhatsApp"
              variant="primary"
              size="lg"
              className="mt-4 w-full"
            />
            <p className="mt-6 text-xs text-white/65">
              {business.phone} • {business.email}
            </p>
            <div className="mt-6">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-white/65">
                Follow our work
              </p>
              <div className="flex gap-3">
                <a
                  href={business.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit BABA CONSTRUCTION on Facebook"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-[var(--color-accent-on-primary)] hover:bg-white/10 hover:text-[var(--color-accent-on-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-on-primary)]"
                >
                  <FaFacebookF aria-hidden="true" />
                </a>
                <a
                  href={business.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit BABA CONSTRUCTION on Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-[var(--color-accent-on-primary)] hover:bg-white/10 hover:text-[var(--color-accent-on-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-on-primary)]"
                >
                  <FaInstagram aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact column */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">
              Office
            </h3>
            <ul className="space-y-2 text-sm text-white/75">
              <li className="flex items-start gap-2">
                <span className="shrink-0 mt-0.5">&#9742;</span>
                <span>{business.phone}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="shrink-0 mt-0.5">&#9993;</span>
                <a
                  href={`mailto:${business.email}`}
                  className="hover:underline"
                >
                  {business.email}
                </a>
              </li>
              <li className="max-w-xs">
                {business.address}
              </li>
              <li>
                <span className="font-medium">Legal name:</span> {business.legalName}
              </li>
              <li>
                <span className="font-medium">GSTIN:</span> {business.gst}
              </li>
            </ul>
          </div>

          {/* Quick links column */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">
              Quick links
            </h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-white/75 hover:text-[var(--color-accent-on-primary)] hover:underline transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/65">
          <p>
            {business.name}. {business.city}.
          </p>
          <p>
            © {new Date().getFullYear()} {business.name}. All rights reserved.
            {' '}
            <span aria-hidden="true">·</span>{' '}
            Build: <time dateTime={import.meta.env.VITE_BUILD_TIMESTAMP}>
              {new Date(import.meta.env.VITE_BUILD_TIMESTAMP).toLocaleString()}
            </time>
          </p>
        </div>
      </div>
    </footer>
  )
}
