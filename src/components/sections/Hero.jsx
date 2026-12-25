/* ------------------------------------------------------------------
   Hero section with headline, WhatsApp CTA and site-visit/quote CTA.
------------------------------------------------------------------ */

import { Link } from 'react-router-dom'
import { FaArrowRight as ArrowRightIcon } from 'react-icons/fa'
import { motion } from 'framer-motion'
import { WhatsAppButton } from '../ui/WhatsAppButton'
import { business } from '../../data/business'
import constructionStage from '../../assets/portfolio/house-construction-stage.jpeg'

export function Hero() {
  return (
    <section className="bg-[var(--color-background)] px-4 py-14 lg:px-8 lg:py-20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-14"
      >
        <div className="max-w-2xl">
          <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-primary)]">
            <span className="h-px w-8 bg-[var(--color-accent)]" />
            Civil engineering & construction
          </p>
          <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-[var(--color-foreground)] sm:text-5xl lg:text-6xl">
            Building with care,
            <span className="block text-[var(--color-primary)]">
              from site to handover.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
            Residential and commercial construction, renovation and turnkey
            projects—planned around your site, scope and budget. Serving{' '}
            {business.serviceAreas.slice(0, 3).join(', ')} and nearby areas.
          </p>

          <div className="mt-6 border-l-2 border-[var(--color-accent)] pl-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted-foreground)]">
            Site assessment <span className="px-2 text-[var(--color-accent)]">·</span>
            Structural work <span className="px-2 text-[var(--color-accent)]">·</span>
            Handover
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton
              context="new project enquiry"
              label="Discuss your project"
              variant="accent"
              size="lg"
              className="w-full sm:w-auto"
            />
            <Link
              to="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-[var(--color-border)] bg-[var(--color-background)] px-6 py-3 text-base font-medium text-[var(--color-primary)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white sm:w-auto"
            >
              Request a site visit <ArrowRightIcon size={18} />
            </Link>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--color-muted)]">
            <a href={`tel:${business.phone}`} className="hover:text-[var(--color-primary)]">
              {business.phone}
            </a>
            <span aria-hidden="true">·</span>
            <a href={`mailto:${business.email}`} className="hover:text-[var(--color-primary)]">
              {business.email}
            </a>
          </div>
        </div>

        <figure className="relative aspect-[4/3] overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-border)] shadow-xl lg:aspect-[5/4]">
          <img
            src={constructionStage}
            alt="Residential home under construction with scaffolding"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#142f45]/90 via-[#142f45]/50 to-transparent px-5 pb-5 pt-16 sm:px-7 sm:pb-7">
            <figcaption className="text-sm font-semibold text-white sm:text-base">
              Residential construction in progress
            </figcaption>
            <p className="mt-1 text-xs text-white/75">
              Baba Construction · Paithan MIDC
            </p>
          </div>
          <span className="absolute left-5 top-5 rounded bg-white/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--color-primary)] shadow-sm sm:left-7 sm:top-7">
            Site work
          </span>
        </figure>
      </motion.div>
    </section>
  )
}
