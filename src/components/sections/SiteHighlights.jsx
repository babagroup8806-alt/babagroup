import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowRight as ArrowRightIcon } from 'react-icons/fa'
import { business } from '../../data/business'
import { services } from '../../data/services'
import { WhatsAppButton } from '../ui/WhatsAppButton'

const tickerItems = [
  ...services.map((service) => service.name),
  ...business.serviceAreas.slice(0, 3).map((area) => `Serving ${area}`),
]

export function SiteHighlights() {
  const [isTickerPaused, setIsTickerPaused] = useState(false)

  return (
    <section aria-label="Services and featured project">
      <div className="bg-[var(--color-primary)] text-[var(--color-primary-foreground)]">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 lg:px-8">
          <span className="hidden shrink-0 text-xs font-bold uppercase tracking-wider text-[var(--color-accent-on-primary)] sm:block">
            Our services
          </span>
          <p className="sr-only">{tickerItems.join(', ')}</p>
          <div className="min-w-0 flex-1 overflow-hidden" aria-hidden="true">
            <div
              className={`home-service-ticker-track${isTickerPaused ? ' is-paused' : ''}`}
            >
              {[0, 1].map((copy) => (
                <ul className="home-service-ticker-group" key={copy}>
                  {tickerItems.map((item) => (
                    <li
                      className="flex shrink-0 items-center gap-3 text-sm font-semibold"
                      key={item}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent-on-primary)]" />
                      {item}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
          <button
            type="button"
            aria-pressed={isTickerPaused}
            aria-label={`${isTickerPaused ? 'Resume' : 'Pause'} moving services banner`}
            onClick={() => setIsTickerPaused((paused) => !paused)}
            className="home-service-ticker-toggle shrink-0 rounded border border-white/30 px-3 py-1 text-xs font-semibold transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {isTickerPaused ? 'Play' : 'Pause'}
          </button>
        </div>
      </div>

      <div className="border-b border-[var(--color-border)] bg-[var(--color-muted)]/5 px-4 py-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-accent)]">
              Featured project · Paithan MIDC
            </p>
            <h2 className="text-xl font-bold text-[var(--color-foreground)] sm:text-2xl">
              Baba Group Premium Row Houses
            </h2>
            <p className="mt-1 text-sm text-[var(--color-muted)]">
              Contact our team for current project details.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              to="/projects/baba-group-premium-row-houses"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-[var(--color-border)] px-5 py-3 text-sm font-semibold text-[var(--color-foreground)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-[var(--color-primary-foreground)]"
            >
              View project <ArrowRightIcon aria-hidden="true" />
            </Link>
            <WhatsAppButton
              context="Baba Group Premium Row Houses project details"
              label="Ask about this project"
              variant="accent"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
