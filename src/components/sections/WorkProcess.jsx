/* ------------------------------------------------------------------
   Work process section.
------------------------------------------------------------------ */

const steps = [
  { title: 'Tell us about your project', body: 'We discuss what you want to build, your priorities and your budget.' },
  { title: 'Visit the site', body: 'We look at the site and talk through the work it needs.' },
  { title: 'Plan and estimate', body: 'We discuss the work, materials, estimate and expected timing.' },
  { title: 'Do the work', body: 'Our team coordinates the agreed work and checks progress by stage.' },
  { title: 'Final checks and handover', body: 'We review the finished work with you and complete the handover.' },
]

export function WorkProcess() {
  return (
    <section className="px-4 py-16 lg:px-8 bg-[var(--color-muted)]/5" id="process">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-accent)]">
            How it works
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-[var(--color-foreground)]">
            The steps from first discussion to handover
          </h2>
          <p className="mt-4 text-[var(--color-muted)]">
            We discuss the plan with you before work begins and keep you informed as it moves forward.
          </p>
        </div>

        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5" role="list">
          {steps.map((step, i) => {
            return (
              <li key={step.title} className="premium-surface flex flex-col gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] p-5">
                <span className="font-mono text-xs font-bold tracking-wider text-[var(--color-accent)]">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-primary)] text-[var(--color-primary-foreground)]">
                    0{i + 1}
                  </span>
                </span>
                <h3 className="font-semibold text-[var(--color-foreground)]">
                  {step.title}
                </h3>
                <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                  {step.body}
                </p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
