/* ------------------------------------------------------------------
   Hero section with headline, WhatsApp CTA and site-visit/quote CTA.
------------------------------------------------------------------ */

import { Link } from 'react-router-dom'
import { FaArrowRight as ArrowRightIcon } from 'react-icons/fa'
import { motion } from 'framer-motion'
import { WhatsAppButton } from '../ui/WhatsAppButton'
import { Button } from '../ui/Button'
import { business } from '../../data/business'
import heroProject from '../../assets/portfolio/modern-home-family.jpeg'

export function Hero() {
  return (
    <section className="relative px-4 py-16 lg:px-8 lg:py-24 overflow-hidden">
      {/* Decorative subtle grid (lightweight SVG background) */}
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_60%_40%_at_50%_30%,black_70%,transparent)] bg-[var(--color-primary)]/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-background)]/90 px-3 py-1 text-xs font-semibold text-[var(--color-foreground)] shadow-sm backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
              Accepting new projects in 2026
            </span>
            <h1 className="mt-5 max-w-3xl text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--color-foreground)] leading-[1.08]">
              Strong foundations.<br />
              <span className="text-[var(--color-accent)]">Spaces built for life.</span>
            </h1>
            <p className="mt-6 text-lg lg:text-xl text-[var(--color-muted)] leading-relaxed max-w-xl">
              {business.tagline} Residential and commercial contractor
              serving {business.serviceAreas.slice(0, 3).join(', ')} and
              surrounding areas.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <WhatsAppButton
                context="new project enquiry"
                label="Chat on WhatsApp"
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              />
              <Link to="/contact">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Request a site visit <ArrowRightIcon size={18} />
                </Button>
              </Link>
            </div>

            <div className="mt-10 flex items-center gap-3 text-xs text-[var(--color-muted-foreground)]">
              <span>{business.phone}</span>
              <span>•</span>
              <a href={`mailto:${business.email}`} className="hover:underline">
                {business.email}
              </a>
            </div>
          </motion.div>

          <div className="lg:col-span-5">
            <ArchitecturalVisual />
          </div>
        </div>

        {/* Trust bar */}
        <div className="mt-16 border border-[var(--color-border)] bg-[var(--color-background)]/70 p-5 md:p-6 rounded-2xl grid md:grid-cols-2 gap-5 text-sm shadow-sm backdrop-blur">
          <div className="flex items-center gap-3 text-[var(--color-muted-foreground)]">
            <span className="w-10 h-10 rounded-full bg-[var(--color-accent)]/10 text-[var(--color-accent)] flex items-center justify-center">
              &#9742;
            </span>
            <div>
              <p className="font-semibold text-[var(--color-foreground)]">
                Free site visit
              </p>
              <p className="text-[var(--color-muted-foreground)]">
                Book a consultation at your property
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-[var(--color-muted-foreground)]">
            <span className="w-10 h-10 rounded-full bg-[var(--color-accent)]/10 text-[var(--color-accent)] flex items-center justify-center">
              &#128203;
            </span>
            <div>
              <p className="font-semibold text-[var(--color-foreground)]">
                No hidden charges
              </p>
              <p className="text-[var(--color-muted-foreground)]">
                Transparent estimates, agreed up front
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ArchitecturalVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.15 }}
      className="relative mx-auto w-full max-w-md"
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="overflow-hidden rounded-[2rem] border-4 border-white/70 bg-white shadow-[0_24px_60px_rgba(15,23,42,.22)] dark:border-white/10"
      >
        <img
          src={heroProject}
          alt="Completed modern home with family and Baba Group team"
          className="aspect-[4/5] h-full w-full object-cover object-center"
        />
      </motion.div>
      <motion.div
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        className="absolute -bottom-5 left-5 rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] px-4 py-3 shadow-xl"
      >
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--color-accent)]">Baba Group</p>
        <p className="mt-1 text-sm font-bold text-[var(--color-foreground)]">Homes built with care</p>
      </motion.div>
    </motion.div>
  )
}
