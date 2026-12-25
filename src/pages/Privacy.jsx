/* ------------------------------------------------------------------
   Privacy policy page. Plain language, no invented claims.
------------------------------------------------------------------ */

import { Head, BusinessSchema } from '../components/ui/Head'
import { WhatsAppButton } from '../components/ui/WhatsAppButton'
import { business } from '../data/business'

export default function Privacy() {
  return (
    <>
      <Head
        title="Privacy Policy"
        description="Privacy policy for Baba Constructions and Developers."
        path="/privacy"
      />
      <BusinessSchema />
      <main className="relative">
        <section className="px-4 py-16 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold tracking-tight text-[var(--color-foreground)] mb-8">
              Privacy Policy
            </h1>
            <p className="text-sm text-[var(--color-muted)] text-xs">
              Last updated: {new Date().toLocaleDateString('en-IN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>

            <div className="mt-8 space-y-6 text-[var(--color-muted)] leading-relaxed">
              <h3 className="font-bold text-[var(--color-foreground)]">
                1. Information we collect
              </h3>
              <p>
                When you use our contact form, we collect your name, phone
                number, email, project type, location, budget and message.
                When you click WhatsApp or call, your phone number may be
                visible to us through WhatsApp or your phone provider.
              </p>

              <h3 className="font-bold text-[var(--color-foreground)]">
                2. How we use your information
              </h3>
              <p>
                We use your details only to respond to your enquiry, schedule
                site visits and share quotes. We do not sell your personal
                information.
              </p>

              <h3 className="font-bold text-[var(--color-foreground)]">
                3. Form submissions
              </h3>
              <p>
                Contact form submissions are sent through Formspree so we can
                receive them by email. Formspree is a third-party service —
                review their privacy policy at formspree.io for details on how
                they handle submissions.
              </p>

              <h3 className="font-bold text-[var(--color-foreground)]">
                4. WhatsApp
              </h3>
              <p>
                WhatsApp chats are handled through WhatsApp's own service.
                Messages are sent to {business.whatsappDisplay}. WhatsApp's
                terms and privacy policy apply to those conversations.
              </p>

              <h3 className="font-bold text-[var(--color-foreground)]">
                5. Cookies and analytics
              </h3>
              <p>
                We use a lightweight, privacy-friendly counter to record when a
                visitor clicks WhatsApp (a "whatsapp_click" event). No personal
                information is stored in that event.
              </p>

              <h3 className="font-bold text-[var(--color-foreground)]">
                6. Your rights
              </h3>
              <p>
                You can ask us what information we hold about you, request a
                correction or ask us to delete it. Contact us at{' '}
                <a href={`mailto:${business.email}`} className="underline">
                  {business.email}
                </a>
                .
              </p>

              <h3 className="font-bold text-[var(--color-foreground)]">
                7. Changes to this policy
              </h3>
              <p>
                We may update this privacy policy from time to time. The latest
                version is always on this page.
              </p>
            </div>

            <div className="mt-12 text-center">
              <WhatsAppButton context="privacy follow-up" label="Questions? WhatsApp us" variant="outline" />
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
