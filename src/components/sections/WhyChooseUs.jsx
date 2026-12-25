/* ------------------------------------------------------------------
   Why choose us section.
------------------------------------------------------------------ */

import { FaCheckCircle as CheckCircleIcon } from 'react-icons/fa'

const reasons = [
  {
    title: 'Transparent pricing',
    body: 'Clear estimates agreed up front — no hidden charges.',
  },
  {
    title: 'Quality materials',
    body: 'We use good-quality materials and follow standard construction practices.',
  },
  {
    title: 'On-time delivery',
    body: 'Project timelines are discussed and tracked so you know what to expect.',
  },
  {
    title: 'Single point of contact',
    body: 'From design to handover, one person coordinates your project.',
  },
]

export function WhyChooseUs() {
  return (
    <section className="px-4 py-16 lg:px-8" id="why-us">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-[var(--color-foreground)]">
            Why choose us
          </h2>
          <p className="mt-4 text-[var(--color-muted)]">
            A residential and commercial contractor focused on solid,
            trustworthy workmanship.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason) => (
            <div key={reason.title} className="p-6 rounded-lg border border-[var(--color-border)]">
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
