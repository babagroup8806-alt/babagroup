/* ------------------------------------------------------------------
   Why choose us section.
------------------------------------------------------------------ */

import { FaCheckCircle as CheckCircleIcon } from 'react-icons/fa'

const reasons = [
  {
    title: 'Site-first planning',
    body: 'We assess the site and agree the project scope before work begins.',
  },
  {
    title: 'Stage-by-stage checks',
    body: 'Quality checks are built into the construction process through to handover.',
  },
  {
    title: 'Clear estimates',
    body: 'Scope, materials, budget and timing are discussed before execution.',
  },
  {
    title: 'Coordinated delivery',
    body: 'A single point of contact helps carry the project from planning to completion.',
  },
]

export function WhyChooseUs() {
  return (
    <section className="px-4 py-16 lg:px-8" id="why-us">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-[var(--color-foreground)]">
            A disciplined approach to construction
          </h2>
          <p className="mt-4 text-[var(--color-muted)]">
            Clear scope, considered planning and consistent oversight at every stage.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason) => (
            <div key={reason.title} className="border border-[var(--color-border)] border-l-2 border-l-[var(--color-accent)] p-6">
              <div className="w-9 h-9 rounded-lg bg-[var(--color-accent)]/10 text-[var(--color-accent)] flex items-center justify-center mb-4">
                <CheckCircleIcon size={20} />
              </div>
              <h3 className="font-semibold text-[var(--color-foreground)] mb-2">
                {reason.title}
              </h3>
              <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                {reason.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
