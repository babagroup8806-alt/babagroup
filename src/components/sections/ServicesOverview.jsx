/* ------------------------------------------------------------------
   Services overview shown on the Home page.
------------------------------------------------------------------ */

import { Link } from 'react-router-dom'
import { services } from '../../data/services'
import { WhatsAppButton } from '../ui/WhatsAppButton'
import { FaBuilding, FaHammer, FaPalette, FaKey } from 'react-icons/fa'

const icons = [FaBuilding, FaHammer, FaPalette, FaKey]

export function ServicesOverview() {
  return (
    <section className="px-4 py-16 lg:px-8" id="services">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-[var(--color-foreground)]">
            Our services
          </h2>
          <p className="mt-4 text-[var(--color-muted)]">
            Residential and commercial contractor — new construction,
            renovation, interiors and turnkey projects.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = icons[index]
            return (
            <article
              key={service.id}
              className="border border-[var(--color-border)] rounded-xl p-6 hover:border-[var(--color-accent)]/50 transition-colors"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-primary)] text-[var(--color-primary-foreground)]">
                <Icon size={20} />
              </div>
              <h3 className="text-lg font-semibold text-[var(--color-foreground)] mb-2">
                {service.name}
              </h3>
              <p className="text-sm text-[var(--color-muted)] leading-relaxed mb-4">
                {service.summary}
              </p>
              <Link
                to={`/services/${service.id}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-accent)] hover:underline"
              >
                Learn more <span aria-hidden="true">&#8594;</span>
              </Link>
            </article>
            )
          })}
        </div>

        <div className="mt-12 text-center">
          <WhatsAppButton
            context="services enquiry"
            label="Discuss your project on WhatsApp"
            variant="outline"
            size="lg"
          />
        </div>
      </div>
    </section>
  )
}
