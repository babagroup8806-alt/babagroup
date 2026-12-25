/* ------------------------------------------------------------------
   Work process section.
------------------------------------------------------------------ */

const steps = [
  { title: 'Consultation', body: 'Confirm project requirements, priorities and budget.' },
  { title: 'Site assessment', body: 'Review the property and define the work scope.' },
  { title: 'Plan & estimate', body: 'Agree the plan, materials, estimate and timeline.' },
  { title: 'Construction', body: 'Coordinate the work and check progress by stage.' },
  { title: 'Inspection & handover', body: 'Complete final checks and hand over the project.' },
]

export function WorkProcess() {
  return (
    <section className="px-4 py-16 lg:px-8 bg-[var(--color-muted)]/5" id="process">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-accent)]">
            Project methodology
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-[var(--color-foreground)]">
            A clear sequence from assessment to handover
          </h2>
          <p className="mt-4 text-[var(--color-muted)]">
            Each stage has a defined scope, next step and point of review.
          </p>
        </div>

        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5" role="list">
          {steps.map((step, i) => {
            return (
              <li key={step.title} className="flex flex-col gap-3 border border-[var(--color-border)] bg-[var(--color-background)] p-5">
                <span className="font-mono text-xs font-bold tracking-wider text-[var(--color-accent)]">
                  STAGE / 0{i + 1}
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
