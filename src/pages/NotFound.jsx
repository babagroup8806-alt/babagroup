/* ------------------------------------------------------------------
   404 Not Found page.
------------------------------------------------------------------ */

import { Head } from '../components/ui/Head'
import { WhatsAppButton } from '../components/ui/WhatsAppButton'

export default function NotFound() {
  return (
    <>
      <Head title="Page not found" path="/404" />
      <main className="relative">
        <section className="px-4 py-20 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <div className="text-6xl font-bold text-[var(--color-primary)] mb-4">
              404
            </div>
            <h1 className="text-2xl font-bold text-[var(--color-foreground)] mb-4">
              Page not found
            </h1>
            <p className="text-[var(--color-muted)] mb-8">
              The page you're looking for doesn't exist. Let's get you back on
              track.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <a
                href="/"
                className="inline-flex items-center justify-center px-6 py-2 rounded-md bg-[var(--color-accent)] text-[var(--color-accent-foreground)] text-sm font-semibold hover:bg-[var(--color-accent-hover)] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
              >
                Go to homepage
              </a>
              <WhatsAppButton context="404" label="Chat on WhatsApp" variant="outline" size="sm" />
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
