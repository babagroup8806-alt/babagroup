import { business } from '../../data/business'

export function BusinessStats() {
  return (
    <section
      aria-label={`${business.name} at a glance`}
      className="bg-[var(--color-primary)] px-4 py-5 text-[var(--color-primary-foreground)] lg:px-8"
    >
      <dl className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-white/15 sm:grid-cols-4 sm:divide-y-0">
        {business.stats.map(({ number, label }) => (
          <div
            key={label}
            className="flex flex-col-reverse items-center justify-center px-3 py-4 text-center sm:py-5"
          >
            <dt className="mt-1 text-xs font-medium uppercase tracking-[0.1em] text-white/70">
              {label}
            </dt>
            <dd className="text-3xl font-bold tracking-tight text-[var(--color-accent-on-primary)]">
              {number}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
