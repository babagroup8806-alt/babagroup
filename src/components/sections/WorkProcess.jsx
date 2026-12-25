/* ------------------------------------------------------------------
   Work process section.
------------------------------------------------------------------ */

const steps = [
  { title: 'Consultation', body: 'We discuss your needs, budget and site.' },
  { title: 'Site visit', body: 'Our team visits the property to assess the work.' },
  { title: 'Design & estimate', body: 'You get a clear plan and transparent quote.' },
  { title: 'Execution', body: 'Construction begins with quality checks at each stage.' },
  { title: 'Handover', body: 'Final inspection and handover of your completed project.' },
]

export function WorkProcess() {
  return (
    <section className="px-4 py-16 lg:px-8 bg-[var(--color-muted)]/5" id="process">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold tracking-tight text-[var(--color-foreground)]">
            How we work
          </h2>
          <p className="mt-4 text-[var(--color-muted)]">
            From first chat to handover, here is what to expect.
          </p>
        </div>

        <ol className="grid md:grid-cols-3 gap-6 relative" role="list">
          {steps.map((step, i) => {
            const isLast = i === steps.length - 1
            return (
              <li key={step.title} className="relative flex flex-col gap-3 p-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-background)]">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[var(--color-primary)] text-[var(--color-primary-foreground)] text-xs font-bold">
                  {i + 1}
                </span>
                <h3 className="font-semibold text-[var(--color-foreground)]">
                  {step.title}
                </h3>
                <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                  {step.body}
                </p>
                {!isLast && (
                  <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rotate-45 border-t border-l border-[var(--color-border)] bg-[var(--color-background)]" />
                )}
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
