/* ------------------------------------------------------------------
   FAQ section (accordion).
------------------------------------------------------------------ */

import { faqs } from '../../data/faqs'
import { FaChevronDown as ChevronDownIcon } from 'react-icons/fa'
import { WhatsAppButton } from '../ui/WhatsAppButton'
import { useState } from 'react'

export function FAQ() {
  const [open, setOpen] = useState(null)

  return (
    <section className="px-4 py-16 lg:px-8" id="faq">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-[var(--color-foreground)]">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-[var(--color-muted)]">
            Have another question? Call or WhatsApp our team.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = open === i
            return (
              <div
                key={i}
                className="border border-[var(--color-border)] rounded-xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between px-6 py-4 text-left text-[var(--color-foreground)] font-medium hover:bg-[var(--color-muted)]/5 transition-colors"
                >
                  {faq.q}
                  <ChevronDownIcon
                    size={18}
                    className={`transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-4 text-sm text-[var(--color-muted)] leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div className="mt-12 text-center">
          <WhatsAppButton
            context="FAQ follow-up"
            label="Still have questions? WhatsApp us"
            variant="outline"
          />
        </div>
      </div>
    </section>
  )
}
