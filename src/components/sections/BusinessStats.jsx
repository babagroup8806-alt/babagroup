import { business } from '../../data/business'

export function BusinessStats() {
  return (
    <section
      aria-label={`${business.name} at a glance`}
      className="border-y border-[var(--color-border)] bg-[var(--color-muted)]/5 px-4 py-8 lg:px-8"
    >
      <dl className="mx-auto grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-3">
        {business.stats.map(({ number, label }) => (
          <div
            key={label}
            className="flex flex-col-reverse items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] px-4 py-6 text-center"
          >
            <dt className="mt-1 text-sm font-medium text-[var(--color-muted)]">
              {label}
            </dt>
            <dd className="text-3xl font-bold tracking-tight text-[var(--color-accent)]">
              {number}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
