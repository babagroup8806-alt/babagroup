/* ------------------------------------------------------------------
   Featured project highlights on the Home page.
------------------------------------------------------------------ */

import { Link } from 'react-router-dom'
import { WhatsAppButton } from '../ui/WhatsAppButton'
import { FaDraftingCompass, FaHome, FaTools } from 'react-icons/fa'
import { motion } from 'framer-motion'
import projectLaunch from '../../assets/brand/baba-holding.jpeg'
import { portfolioPhotos } from '../../data/portfolioPhotos'

const capabilities = [
  { title: 'Build a home', text: 'Discuss a new home, extension or residential building with our team.', icon: FaHome, to: '/services/new-construction' },
  { title: 'Build a business space', text: 'Plan a commercial building around your site and requirements.', icon: FaDraftingCompass, to: '/services/new-construction' },
  { title: 'Update an existing space', text: 'Ask us about renovation work and interiors for homes or workplaces.', icon: FaTools, to: '/services' },
]

export function FeaturedProjects() {
  return (
    <section className="px-4 py-16 lg:px-8 bg-[var(--color-muted)]/5" id="projects">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-[var(--color-foreground)]">
            Our work
          </h2>
          <p className="mt-4 text-[var(--color-muted)]">
            Browse photos shared by our team and learn about a current Baba Group project.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="premium-surface mb-8 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-background)] shadow-lg"
        >
          <div className="grid lg:grid-cols-[1.25fr_.75fr]">
            <div className="aspect-[4/3] overflow-hidden bg-white">
              <motion.img
                whileHover={{ scale: 1.025 }}
                transition={{ duration: 0.5 }}
                src={projectLaunch}
                alt="Launch artwork for Baba Group Premium Row Houses"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex flex-col justify-center p-6 lg:p-8">
              <span className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-accent)]">Featured development</span>
              <h3 className="text-2xl font-bold text-[var(--color-foreground)]">Baba Group Premium Row Houses</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                A row-house development in Paithan MIDC. Contact us for current project details.
              </p>
              <Link to="/projects/baba-group-premium-row-houses" className="mt-5 inline-flex w-fit text-sm font-semibold text-[var(--color-accent)] hover:underline">
                View development →
              </Link>
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {capabilities.map(({ title, text, icon: Icon, to }) => (
            <article key={title} className="premium-surface rounded-2xl border border-[var(--color-border)] bg-[var(--color-background)] p-6">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
                <Icon size={22} />
              </div>
              <h3 className="text-lg font-semibold text-[var(--color-foreground)]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">{text}</p>
              <Link to={to} className="mt-5 inline-flex text-sm font-semibold text-[var(--color-accent)] hover:underline">
                Explore services →
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-14">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h3 className="text-2xl font-bold text-[var(--color-foreground)]">Photos of our work</h3>
              <p className="mt-1 text-sm text-[var(--color-muted)]">Construction progress, completed homes and handovers shared by Baba Group.</p>
            </div>
            <Link to="/projects/residential-construction-and-handover" className="text-sm font-semibold text-[var(--color-accent)] hover:underline">
              View all photos →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[portfolioPhotos[0], portfolioPhotos[2], portfolioPhotos[5], portfolioPhotos[11]].map((photo) => (
              <motion.figure
                key={photo.src}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] shadow-sm"
              >
                <img src={photo.src} alt={photo.alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                <figcaption className="px-4 py-3 text-sm font-medium text-[var(--color-foreground)]">{photo.caption}</figcaption>
              </motion.figure>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <WhatsAppButton
            context="Baba Group Premium Row Houses project enquiry"
            label="Ask about this development on WhatsApp"
            variant="outline"
            size="lg"
          />
        </div>
      </div>
    </section>
  )
}
