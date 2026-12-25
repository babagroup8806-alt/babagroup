/* ------------------------------------------------------------------
   Services listing page.
------------------------------------------------------------------ */

import { Head, BusinessSchema } from '../components/ui/Head'
import { services } from '../data/services'
import { WhatsAppButton } from '../components/ui/WhatsAppButton'
import { SiteHighlights } from '../components/sections/SiteHighlights'
import { FaBuilding, FaHammer, FaPalette, FaKey } from 'react-icons/fa'

const serviceIcons = [FaBuilding, FaHammer, FaPalette, FaKey]

export default function Services() {
  return (
    <>
      <Head
        title="Services"
        description="Our construction services: new construction, renovation, interiors and turnkey projects."
        path="/services"
      />
      <BusinessSchema />
      <main className="relative">
        <SiteHighlights />
        <section className="px-4 py-16 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold tracking-tight text-[var(--color-foreground)]">
              Our services
            </h1>
            <p className="mt-4 text-[var(--color-muted)] leading-relaxed">
              We are a residential and commercial contractor offering new
              construction, renovation, interiors and turnkey projects for
              homeowners, developers and businesses.
            </p>
          </div>

          <div className="max-w-4xl mx-auto mt-12 grid md:grid-cols-2 gap-6">
            {services.map((service, index) => {
              const Icon = serviceIcons[index]
              return (
              <article
                key={service.id}
                className="border border-[var(--color-border)] rounded-xl p-6 flex flex-col hover:border-[var(--color-accent)]/50 transition-colors"
              >
                <div className="flex items-start gap-3 mb-4">
                  <span className="shrink-0 w-9 h-9 rounded-lg bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center">
                    <Icon size={18} />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-[var(--color-foreground)]">
                      {service.name}
                    </h3>
                    <p className="text-sm text-[var(--color-muted)]">
                      {service.summary}
                    </p>
                  </div>
                </div>

                <h4 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-muted-foreground)] mb-2">
                  Scope of work
                </h4>
                <ul className="list-disc list-inside text-sm text-[var(--color-muted)] space-y-1 mb-4">
                  {service.scope.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="mt-auto pt-4 border-t border-[var(--color-border)]">
                  <WhatsAppButton
                    context={`services — ${service.name}`}
                    label={`Discuss ${service.name} on WhatsApp`}
                    variant="outline"
                    className="w-full"
                  />
                </div>
              </article>
              )
            })}
          </div>

          <div className="mt-16 text-center">
            <WhatsAppButton
              context="services overview"
              label="Discuss your project on WhatsApp"
              variant="primary"
              size="lg"
            />
          </div>
        </section>
      </main>
    </>
  )
}
