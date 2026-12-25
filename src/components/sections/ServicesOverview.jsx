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
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-accent)]">
            Civil engineering & construction
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-[var(--color-foreground)]">
            Practical solutions for every stage of a build
          </h2>
          <p className="mt-4 leading-relaxed text-[var(--color-muted)]">
            From site assessment and structural work to renovation, interiors
            and handover, our services support residential and commercial projects.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = icons[index]
            return (
            <article
              key={service.id}
              className="group border border-[var(--color-border)] border-t-2 border-t-[var(--color-accent)]/70 rounded-xl p-6 transition-colors hover:border-[var(--color-accent)]"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--color-primary)] text-[var(--color-primary-foreground)]">
                  <Icon size={19} />
                </span>
                <span className="font-mono text-xs font-semibold tracking-wider text-[var(--color-muted-foreground)]">
                  SERVICE / 0{index + 1}
                </span>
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
