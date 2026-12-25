/* ------------------------------------------------------------------
   Hero section with headline, WhatsApp CTA and site-visit/quote CTA.
------------------------------------------------------------------ */

import { Link } from 'react-router-dom'
import { FaArrowRight as ArrowRightIcon } from 'react-icons/fa'
import { motion } from 'framer-motion'
import { WhatsAppButton } from '../ui/WhatsAppButton'
import { business } from '../../data/business'
import heroProject from '../../assets/portfolio/modern-home-family.jpeg'

export function Hero() {
  return (
    <section
      className="relative isolate flex min-h-[68vh] items-center justify-center overflow-hidden bg-cover bg-center px-4 py-24 text-center text-white lg:min-h-[76vh]"
      style={{
        backgroundImage: `linear-gradient(rgba(31, 41, 51, .76), rgba(31, 41, 51, .78)), url(${heroProject})`,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65 }}
        className="relative mx-auto max-w-4xl"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
          <span className="h-2 w-2 rounded-full bg-[var(--color-accent)]" />
          Baba Group · Paithan MIDC
        </span>
        <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          Strong foundations.<br />
          <span className="text-[var(--color-accent)]">Spaces built for life.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
          {business.tagline} Serving {business.serviceAreas.slice(0, 3).join(', ')} and surrounding areas.
        </p>
        <p className="mt-4 text-sm font-medium text-white/75">
          New construction <span className="px-2 text-[var(--color-accent)]">•</span>
          Renovation <span className="px-2 text-[var(--color-accent)]">•</span>
          Interiors & turnkey projects
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <WhatsAppButton
            context="new project enquiry"
            label="Get a free consultation"
            variant="accent"
            size="lg"
            className="w-full sm:w-auto"
          />
          <Link to="/contact">
            <span className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-white/60 bg-white/10 px-6 py-3 text-base font-medium text-white transition-colors hover:bg-white hover:text-[#1f2933] sm:w-auto">
              Request a site visit <ArrowRightIcon size={18} />
            </span>
          </Link>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-white/75">
          <a href={`tel:${business.phone}`} className="hover:text-white">{business.phone}</a>
          <span aria-hidden="true">•</span>
          <a href={`mailto:${business.email}`} className="hover:text-white">{business.email}</a>
        </div>
      </motion.div>
    </section>
  )
}
