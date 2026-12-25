/* ------------------------------------------------------------------
   Why choose us section.
------------------------------------------------------------------ */

import { FaCheckCircle as CheckCircleIcon } from 'react-icons/fa'

const reasons = [
  {
    title: 'Start with your site',
    body: 'We visit the site and discuss the work you need before planning the job.',
  },
  {
    title: 'Review work as it progresses',
    body: 'We check progress at each stage and discuss what comes next.',
  },
  {
    title: 'Discuss the details first',
    body: 'We talk about the work, materials, estimate and expected timing before starting.',
  },
  {
    title: 'Stay in touch',
    body: 'You can speak with our team about progress, questions and next steps.',
  },
]

export function WhyChooseUs() {
  return (
    <section className="px-4 py-16 lg:px-8" id="why-us">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-[var(--color-foreground)]">
            What to expect when you work with us
          </h2>
          <p className="mt-4 text-[var(--color-muted)]">
            We talk through the work and your expectations before construction begins.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason) => (
            <div key={reason.title} className="premium-surface rounded-xl border border-[var(--color-border)] border-l-2 border-l-[var(--color-accent)] bg-[var(--color-background)] p-6">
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
