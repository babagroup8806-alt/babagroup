/* ------------------------------------------------------------------
   Featured projects on the Home page.
   Real project photos are not yet available — this shows a clearly
   labelled placeholder and a WhatsApp CTA to request the portfolio.
------------------------------------------------------------------ */

import { Link } from 'react-router-dom'
import { WhatsAppButton } from '../ui/WhatsAppButton'
import { FaDraftingCompass, FaHome, FaTools } from 'react-icons/fa'
import { motion } from 'framer-motion'
import projectLaunch from '../../assets/brand/baba-holding.jpeg'

const capabilities = [
  { title: 'Residential construction', text: 'From independent homes to renovations and extensions.', icon: FaHome },
  { title: 'Commercial spaces', text: 'Practical, durable spaces planned for business needs.', icon: FaDraftingCompass },
  { title: 'Renovation & interiors', text: 'Thoughtful upgrades for existing homes and workplaces.', icon: FaTools },
]

export function FeaturedProjects() {
  return (
    <section className="px-4 py-16 lg:px-8 bg-[var(--color-muted)]/5" id="projects">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-[var(--color-foreground)]">
            Project capabilities
          </h2>
          <p className="mt-4 text-[var(--color-muted)]">
            Planned around your site, timeline and budget — from the first consultation to handover.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mb-8 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-background)] shadow-lg"
        >
          <div className="grid lg:grid-cols-[1.25fr_.75fr]">
            <div className="overflow-hidden">
              <motion.img
                whileHover={{ scale: 1.025 }}
                transition={{ duration: 0.5 }}
                src={projectLaunch}
                alt="Baba Group premium row houses"
                className="h-full min-h-72 w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center p-6 lg:p-8">
              <span className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-accent)]">Featured development</span>
              <h3 className="text-2xl font-bold text-[var(--color-foreground)]">Baba Group Premium Row Houses</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                Modern row houses in Paithan MIDC with practical planning and complete community infrastructure.
              </p>
              <Link to="/projects" className="mt-5 inline-flex w-fit text-sm font-semibold text-[var(--color-accent)] hover:underline">
                View development →
              </Link>
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {capabilities.map(({ title, text, icon: Icon }) => (
            <article key={title} className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-background)] p-6">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
                <Icon size={22} />
              </div>
              <h3 className="text-lg font-semibold text-[var(--color-foreground)]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">{text}</p>
              <Link to="/services" className="mt-5 inline-flex text-sm font-semibold text-[var(--color-accent)] hover:underline">
                Explore services →
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <WhatsAppButton
            context="featured projects enquiry"
            label="Ask about our past projects on WhatsApp"
            variant="outline"
            size="lg"
          />
        </div>
      </div>
    </section>
  )
}
