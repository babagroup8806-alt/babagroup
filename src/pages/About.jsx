/* ------------------------------------------------------------------
   About page: story, team, safety and quality practices.
------------------------------------------------------------------ */

import { Head, BusinessSchema } from '../components/ui/Head'
import { WhatsAppButton } from '../components/ui/WhatsAppButton'
import { Button } from '../components/ui/Button'
import { business } from '../data/business'
import { portfolioPhotos } from '../data/portfolioPhotos'

export default function About() {
  return (
    <>
      <Head
        title="About Us"
        description="Learn about Baba Constructions and Developers, a residential and commercial contractor."
        path="/about"
      />
      <BusinessSchema />
      <main className="relative">
        <section className="px-4 py-16 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold tracking-tight text-[var(--color-foreground)]">
              About {business.name}
            </h1>
            <p className="mt-4 text-lg text-[var(--color-muted)] leading-relaxed">
              {business.tagline} We are a residential and commercial
              contractor serving {business.serviceAreas.join(', ')} and
              surrounding areas.
            </p>
            <p className="mt-4 text-lg text-[var(--color-muted)] leading-relaxed">
              Our focus is on solid, trustworthy workmanship — from new
              construction and renovation to interiors and turnkey
              projects for homeowners, developers and businesses.
            </p>
          </div>
        </section>

        {/* Our approach / safety & quality */}
        <section className="py-16 border-y border-[var(--color-border)]">
          <div className="max-w-7xl mx-auto px-4 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-start">
              <div>
                <h2 className="text-2xl font-bold text-[var(--color-foreground)] mb-6">
                  Our approach
                </h2>
                <ul className="space-y-4 text-[var(--color-muted)] leading-relaxed">
                  <li className="flex gap-3">
                    <span className="shrink-0 text-[var(--color-accent)]">&#10003;</span>
                    <span>Clear, transparent estimates agreed before work starts.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="shrink-0 text-[var(--color-accent)]">&#10003;</span>
                    <span>Quality materials and standard construction practices.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="shrink-0 text-[var(--color-accent)]">&#10003;</span>
                    <span>A single point of contact from design to handover.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="shrink-0 text-[var(--color-accent)]">&#10003;</span>
                    <span>Site visits and consultations before any commitment.</span>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[var(--color-foreground)] mb-6">
                  Safety and quality practices
                </h2>
                <ul className="space-y-4 text-[var(--color-muted)] leading-relaxed">
                  <li className="flex gap-3">
                    <span className="shrink-0 text-[var(--color-accent)]">&#10003;</span>
                    <span>Quality checks at every stage of construction.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="shrink-0 text-[var(--color-accent)]">&#10003;</span>
                    <span>Site safety practices during execution.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="shrink-0 text-[var(--color-accent)]">&#10003;</span>
                    <span>Final inspection and snagging before handover.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Project readiness */}
        <section className="px-4 py-16 lg:px-8 bg-[var(--color-muted)]/5">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-[var(--color-foreground)] mb-6">
              Start your project with clarity
            </h2>
            <p className="text-[var(--color-muted)] leading-relaxed mb-6">
              We begin with a property visit and a practical discussion of scope,
              materials, budget and timing. You receive an agreed plan before
              execution begins.
            </p>
            <dl className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="bg-[var(--color-background)] p-4 rounded-lg border border-[var(--color-border)]">
                <dt className="text-[var(--color-muted-foreground)] text-xs uppercase tracking-wider">Step 1</dt>
                <dd className="mt-1 text-[var(--color-foreground)] font-medium">
                  Consultation
                </dd>
              </div>
              <div className="bg-[var(--color-background)] p-4 rounded-lg border border-[var(--color-border)]">
                <dt className="text-[var(--color-muted-foreground)] text-xs uppercase tracking-wider">Step 2</dt>
                <dd className="mt-1 text-[var(--color-foreground)] font-medium">
                  Plan & estimate
                </dd>
              </div>
              <div className="bg-[var(--color-background)] p-4 rounded-lg border border-[var(--color-border)]">
                <dt className="text-[var(--color-muted-foreground)] text-xs uppercase tracking-wider">Step 3</dt>
                <dd className="mt-1 text-[var(--color-foreground)] font-medium">
                  Execution & handover
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Team and handover moments */}
        <section className="px-4 py-16 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-[var(--color-foreground)] mb-4">
              The people behind each project
            </h2>
            <p className="text-[var(--color-muted)] mb-8">
              Site visits, design discussions and handover moments are all part of the work.
            </p>
            <div className="grid gap-5 text-left sm:grid-cols-2 lg:grid-cols-3">
              {[portfolioPhotos[4], portfolioPhotos[7], portfolioPhotos[8]].map((photo) => (
                <figure key={photo.src} className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-background)]">
                  <img src={photo.src} alt={photo.alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                  <figcaption className="px-4 py-3 text-sm font-medium text-[var(--color-foreground)]">{photo.caption}</figcaption>
                </figure>
              ))}
            </div>
            <div className="mt-8 flex justify-center gap-4">
              <WhatsAppButton
                context="team enquiry"
                label="Get in touch with the team"
                variant="outline"
              />
              <Button variant="ghost">Request a site visit</Button>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
