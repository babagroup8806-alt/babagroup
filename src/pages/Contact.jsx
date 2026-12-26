/* ------------------------------------------------------------------
   Contact page: form, map placeholder, click-to-call and WhatsApp.
------------------------------------------------------------------ */

import { Head, BusinessSchema } from '../components/ui/Head'
import ContactForm from '../components/forms/ContactForm'
import { WhatsAppButton } from '../components/ui/WhatsAppButton'
import { business, phoneLink } from '../data/business'

export default function Contact() {
  return (
    <>
      <Head
        title="Contact Us"
        description={`Get in touch with ${business.name} — WhatsApp, call, email or visit our office.`}
        path="/contact"
      />
      <BusinessSchema />
      <main className="relative">
        <section className="px-4 py-16 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-3xl font-bold tracking-tight text-[var(--color-foreground)]">
                Get in touch
              </h1>
              <p className="mt-4 text-[var(--color-muted)]">
                Request a site visit or a quote. Fastest way to reach us:
                WhatsApp.
              </p>
            </div>

            <div className="grid lg:grid-cols-12 gap-8">
              {/* Contact form */}
              <div className="lg:col-span-7">
                <div className="border border-[var(--color-border)] rounded-xl p-6 lg:p-8 bg-[var(--color-background)]">
                  <ContactForm />
                </div>
              </div>

              {/* Contact info sidebar */}
              <div className="lg:col-span-5 space-y-8">
                <div className="border border-[var(--color-border)] rounded-xl p-6 bg-[var(--color-background)]">
                  <h2 className="text-xl font-bold text-[var(--color-foreground)] mb-4">
                    Quick contact
                  </h2>
                  <ul className="space-y-5">
                    <li className="flex items-start gap-4">
                      <div className="shrink-0 w-10 h-10 rounded-lg bg-[var(--color-accent)]/10 text-[var(--color-accent)] flex items-center justify-center mt-0.5">
                        &#9742;
                      </div>
                      <div>
                        <p className="font-semibold text-[var(--color-foreground)]">Call us</p>
                        <a
                          href={phoneLink}
                          className="text-[var(--color-accent)] hover:underline text-sm"
                        >
                          {business.phone}
                        </a>
                        <p className="text-xs text-[var(--color-muted-foreground)]">
                          Click to call (mobile)
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start gap-4">
                      <div className="shrink-0 w-10 h-10 rounded-lg bg-[var(--color-accent)]/10 text-[var(--color-accent)] flex items-center justify-center mt-0.5">
                        &#9993;
                      </div>
                      <div>
                        <p className="font-semibold text-[var(--color-foreground)]">Email us</p>
                        <a
                          href={`mailto:${business.email}`}
                          className="text-[var(--color-accent)] hover:underline text-sm"
                        >
                          {business.email}
                        </a>
                      </div>
                    </li>
                    <li className="flex items-start gap-4">
                      <div className="shrink-0 w-10 h-10 rounded-lg bg-[var(--color-accent)]/10 text-[var(--color-accent)] flex items-center justify-center mt-0.5">
                        &#128205;
                      </div>
                      <div>
                        <p className="font-semibold text-[var(--color-foreground)]">Visit us</p>
                        <p className="text-sm text-[var(--color-muted)] leading-relaxed max-w-xs">
                          {business.address}
                        </p>
                        <dl className="mt-3 space-y-1 text-xs text-[var(--color-muted)]">
                          <div>
                            <dt className="inline font-medium text-[var(--color-foreground)]">Firm name: </dt>
                            <dd className="inline">{business.name}</dd>
                          </div>
                          <div>
                            <dt className="inline font-medium text-[var(--color-foreground)]">Legal name: </dt>
                            <dd className="inline">{business.legalName}</dd>
                          </div>
                          <div>
                            <dt className="inline font-medium text-[var(--color-foreground)]">GSTIN: </dt>
                            <dd className="inline">{business.gst}</dd>
                          </div>
                        </dl>
                      </div>
                    </li>
                    <li className="flex items-start gap-4">
                      <div className="shrink-0 w-10 h-10 rounded-lg bg-[#117a45] text-white flex items-center justify-center mt-0.5">
                        &#128241;
                      </div>
                      <div>
                        <p className="font-semibold text-[var(--color-foreground)]">WhatsApp</p>
                        <a
                          href={`https://wa.me/${business.whatsapp}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#117a45] hover:text-[#0d653a] hover:underline text-sm font-medium"
                        >
                          {business.whatsappDisplay}
                        </a>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="bg-[var(--color-primary)] p-6 rounded-xl text-[var(--color-primary-foreground)]">
                  <h2 className="text-xl font-bold mb-3">Prefer to chat?</h2>
                  <p className="mb-4 text-[var(--color-primary-foreground)]/90">
                    Send us a message on WhatsApp and we'll reply quickly.
                  </p>
                  <WhatsAppButton
                    context="contact page"
                    label="Chat on WhatsApp"
                    variant="primary"
                    size="lg"
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Service areas map placeholder */}
        <section className="py-16 border-t border-[var(--color-border)]">
          <div className="max-w-7xl mx-auto px-4 lg:px-8">
            <h2 className="text-2xl font-bold text-[var(--color-foreground)] mb-6">
              We serve your area
            </h2>
            <p className="text-[var(--color-muted)] mb-6">
              {business.serviceAreas.join(', ')} and surrounding areas.
            </p>
            <div className="flex flex-wrap gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] p-5">
              {business.serviceAreas.map((area) => (
                <span key={area} className="rounded-full border border-[var(--color-border)] bg-[var(--color-muted)]/5 px-4 py-2 text-sm text-[var(--color-foreground)]">
                  {area}
                </span>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
