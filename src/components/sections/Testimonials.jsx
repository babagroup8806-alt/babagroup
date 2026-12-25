/* ------------------------------------------------------------------
   Testimonials section.
   Hidden until real testimonials are provided — we never invent
   testimonials per the content rules.
------------------------------------------------------------------ */

export function Testimonials() {
  // No real testimonials available yet. Render an empty/hidden section
  // so nothing fabricated is shown. Add testimonials to src/data and
  // uncomment/extend this section when ready.
  return null
}

export function TestimonialsPlaceholder() {
  return (
    <section className="px-4 py-16 lg:px-8" id="testimonials" aria-hidden="true">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="sr-only">Testimonials</h2>
        <p className="text-xs text-[var(--color-muted)] uppercase tracking-wider">
          [Placeholder] Testimonials will appear here once real customer
          feedback is provided.
        </p>
      </div>
    </section>
  )
}
