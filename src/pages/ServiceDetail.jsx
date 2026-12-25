/* ------------------------------------------------------------------
   Service detail page: scope and typical process.
------------------------------------------------------------------ */

import { Head, BusinessSchema } from '../components/ui/Head'
import { findService } from '../data/services'
import { WhatsAppButton } from '../components/ui/WhatsAppButton'
import { ImagePlaceholder } from '../components/ui/ImagePlaceholder'
import { useParams } from 'react-router-dom'

export default function ServiceDetail() {
  const { id } = useParams()
  const service = findService(id)

  if (!service) {
    return (
      <>
        <Head title="Service not found" path="/services" />
        <main className="px-4 py-16 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="text-2xl font-bold text-[var(--color-foreground)]">
              Service not found
            </h1>
            <p className="mt-4 text-[var(--color-muted)]">
              The service you requested does not exist.
            </p>
          </div>
        </main>
      </>
    )
  }

  return (
    <>
      <Head
        title={service.name}
        description={service.summary}
        path={`/services/${service.id}`}
      />
      <BusinessSchema />
      <main className="relative">
        <section className="px-4 py-16 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <nav className="mb-6 text-xs text-[var(--color-muted-foreground)]">
              <span className="mr-2">You are here:</span>{' '}
              <a href="/services" className="hover:underline">
                Services
              </a>{' '}
              <span aria-hidden="true">›</span>{' '}
              <span className="text-[var(--color-foreground)] font-medium">
                {service.name}
              </span>
            </nav>

            <h1 className="text-3xl font-bold tracking-tight text-[var(--color-foreground)] mb-4">
              {service.name}
            </h1>
            <p className="text-lg text-[var(--color-muted)] mb-8">
              {service.summary}
            </p>

            <div className="grid md:grid-cols-2 gap-10">
              <div className="space-y-6">
                {service.image ? (
                  <ImagePlaceholder
                    src={service.image}
                    alt={service.imageAlt}
                    label={service.imageAlt}
                    width={600}
                    height={420}
                    className="aspect-[5/3.5] rounded-2xl"
                  />
                ) : (
                  <div className="aspect-[5/3.5] rounded-2xl border border-[var(--color-border)] bg-[var(--color-primary)] relative overflow-hidden">
                    <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
                    <div className="absolute inset-x-[18%] bottom-[12%] h-[70%] border-[8px] border-[var(--color-accent)] bg-white/5" />
                  </div>
                )}
                <div className="pt-4 border-t border-[var(--color-border)]">
                  <WhatsAppButton
                    context={`service detail — ${service.name}`}
                    label={`Discuss ${service.name} on WhatsApp`}
                    variant="outline"
                    size="md"
                    className="w-full"
                  />
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-[var(--color-foreground)] mb-3">
                    Scope of work
                  </h2>
                  <ul className="list-disc list-inside text-[var(--color-muted)] space-y-2 leading-relaxed">
                    {service.scope.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-[var(--color-border)]">
                  <h2 className="text-xl font-bold text-[var(--color-foreground)] mb-3">
                    Typical process
                  </h2>
                  <ol className="list-decimal list-inside text-[var(--color-muted)] space-y-2 leading-relaxed">
                    {service.typicalProcess.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
