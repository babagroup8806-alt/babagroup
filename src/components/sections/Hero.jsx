/* ------------------------------------------------------------------
   Hero section with headline, WhatsApp CTA and site-visit/quote CTA.
------------------------------------------------------------------ */

import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FaArrowLeft as ArrowLeftIcon,
  FaArrowRight as ArrowRightIcon,
} from 'react-icons/fa'
import { motion } from 'framer-motion'
import { WhatsAppButton } from '../ui/WhatsAppButton'
import { business } from '../../data/business'
import { portfolioPhotos } from '../../data/portfolioPhotos'
import heroBackground from '../../assets/background-home-page.png'

export function Hero() {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const [selectedProjectType, setSelectedProjectType] = useState('New construction')
  const activePhoto = portfolioPhotos[activePhotoIndex]
  const projectTypes = [
    'New construction',
    'Renovation',
    'Interiors',
    'Commercial',
    'Not sure yet',
  ]

  useEffect(() => {
    if (isHovered || isFocused) return undefined

    const intervalId = window.setInterval(() => {
      setActivePhotoIndex((index) => (index + 1) % portfolioPhotos.length)
    }, 5000)

    return () => window.clearInterval(intervalId)
  }, [isHovered, isFocused])

  const showPreviousPhoto = () => {
    setActivePhotoIndex(
      (index) => (index - 1 + portfolioPhotos.length) % portfolioPhotos.length,
    )
  }

  const showNextPhoto = () => {
    setActivePhotoIndex((index) => (index + 1) % portfolioPhotos.length)
  }

  return (
    <section
      className="relative isolate min-h-[660px] overflow-hidden bg-cover bg-center px-4 py-20 lg:px-8 lg:min-h-[720px] lg:py-28"
      style={{ backgroundImage: `url(${heroBackground})` }}
    >
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(7,24,38,0.94)_0%,rgba(7,24,38,0.78)_50%,rgba(7,24,38,0.28)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_18%_22%,rgba(183,134,67,0.18),transparent_38%)]" />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="mx-auto grid min-h-[488px] max-w-7xl items-center gap-12 md:grid-cols-[1.1fr_0.9fr] md:gap-8 lg:min-h-[520px] lg:gap-14"
      >
        <div className="max-w-2xl rounded-2xl border border-white/10 bg-[#071826]/35 px-5 py-6 shadow-2xl shadow-black/10 backdrop-blur-[2px] sm:px-7 sm:py-8">
          <p className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/90">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent-on-primary)] shadow-[0_0_12px_var(--color-accent-on-primary)]" />
            Building across Paithan and nearby areas
          </p>
          <h1 className="font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            A place to call yours.
            <span className="mt-2 block text-[var(--color-accent-on-primary)]">
              Built with care, from the ground up.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            From your first site visit to the final handover, we bring your
            plans for a home or business space to life with thoughtful
            construction, renovation and interior work.
          </p>

          <div className="mt-6 border-l-2 border-[var(--color-accent-on-primary)] pl-4 text-xs font-semibold uppercase tracking-[0.12em] text-white/80">
            Site visit <span className="px-2 text-[var(--color-accent-on-primary)]">·</span>
            Agree the work <span className="px-2 text-[var(--color-accent-on-primary)]">·</span>
            Build and handover
          </div>

          <fieldset className="mt-6">
            <legend className="mb-2 text-sm font-semibold text-white">
              What are you planning?
            </legend>
            <div className="flex flex-wrap gap-2">
              {projectTypes.map((projectType) => {
                const isSelected = selectedProjectType === projectType

                return (
                  <button
                    key={projectType}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedProjectType(projectType)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      isSelected
                        ? 'border-[var(--color-accent-on-primary)] bg-[var(--color-accent-on-primary)] text-[#071826]'
                        : 'border-white/40 bg-white/10 text-white hover:border-white hover:bg-white/20'
                    }`}
                  >
                    {projectType}
                  </button>
                )
              })}
            </div>
          </fieldset>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton
              context={`new project enquiry — ${selectedProjectType}`}
              label={`Ask about ${selectedProjectType.toLowerCase()}`}
              variant="accent"
              size="lg"
              className="w-full sm:w-auto"
            />
            <Link
              to="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-white/50 bg-white/10 px-6 py-3 text-base font-medium text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-[#071826] sm:w-auto"
            >
              Request a site visit <ArrowRightIcon size={18} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/80">
            <a href={`tel:${business.phone}`} className="hover:text-white">
              {business.phone}
            </a>
            <span aria-hidden="true">·</span>
            <a href={`mailto:${business.email}`} className="hover:text-white">
              {business.email}
            </a>
          </div>
        </div>

        <figure
          className="relative mx-auto aspect-[4/3] w-full max-w-xl overflow-hidden rounded-2xl border border-white/30 bg-[#071826]/30 shadow-[0_32px_90px_rgba(0,0,0,0.4)] ring-1 ring-white/10 md:mx-0 md:justify-self-end"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setIsFocused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsFocused(false)
            }
          }}
        >
          <img
            key={activePhoto.src}
            src={activePhoto.src}
            alt={activePhoto.alt}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071826]/90 via-[#071826]/45 to-transparent px-5 pb-5 pt-16 sm:px-7 sm:pb-7">
            <figcaption className="text-sm font-semibold text-white sm:text-base">
              {activePhoto.caption}
            </figcaption>
            <p className="mt-1 text-xs text-white/75">
              Baba Construction · Paithan MIDC
            </p>
          </div>
          <button
            type="button"
            onClick={showPreviousPhoto}
            aria-label="Show previous project image"
            className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#071826]/75 text-white shadow transition-colors hover:bg-[#071826] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ArrowLeftIcon aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={showNextPhoto}
            aria-label="Show next project image"
            className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#071826]/75 text-white shadow transition-colors hover:bg-[#071826] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ArrowRightIcon aria-hidden="true" />
          </button>
          <span className="absolute right-4 top-4 rounded-full bg-[#071826]/75 px-3 py-1 text-xs font-semibold text-white">
            {activePhotoIndex + 1} / {portfolioPhotos.length}
          </span>
        </figure>
      </motion.div>
    </section>
  )
}
