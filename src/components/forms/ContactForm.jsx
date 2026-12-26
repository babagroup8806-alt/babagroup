/* ------------------------------------------------------------------
   Contact form: submits to Formspree. Endpoint comes from
   VITE_FORMSPREE_ENDPOINT (see .env.example). Includes client-side
   validation and a honeypot field for spam protection.
------------------------------------------------------------------ */

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../ui/Button'
import { WhatsAppButton } from '../ui/WhatsAppButton'
import { business } from '../../data/business'

const projectTypes = [
  'New construction',
  'Renovation',
  'Interiors',
  'Turnkey project',
  'Not sure',
]

const budgetRanges = [
  'Under ₹5 lakh',
  '₹5–10 lakh',
  '₹10–25 lakh',
  '₹25–50 lakh',
  '₹50 lakh and above',
  'Not sure',
]

export default function ContactForm({ className = '' }) {
  const [status, setStatus] = useState(null) // 'idle' | 'submitting' | 'success' | 'error'
  const [errors, setErrors] = useState({})
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    projectType: '',
    location: '',
    budget: '',
    message: '',
    // Honeypot — left empty by real users; filled by bots
    _hp: '',
  })

  const endpoint = (
    import.meta.env.VITE_FORMSPREE_ENDPOINT ||
    'https://formspree.io/f/mbgyqolw'
  ).trim()
  const hasValidEndpoint = /^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(
    endpoint,
  )

  const validate = () => {
    const next = {}
    if (!formData.name.trim()) next.name = 'Please enter your name'
    const phoneRe = /^[0-9\s+-]{7,}$/
    if (!formData.phone.trim()) next.phone = 'Please enter your phone number'
    else if (!phoneRe.test(formData.phone)) next.phone = 'Enter a valid phone number'
    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      next.email = 'Enter a valid email address'
    }
    if (!formData.projectType) next.projectType = 'Please select a project type'
    if (!formData.location.trim()) next.location = 'Please enter your location'
    if (!formData.message.trim()) next.message = 'Please enter a message'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleChange = (key) => (e) => {
    setFormData((prev) => ({ ...prev, [key]: e.target.value }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    // Spam protection: honeypot must be empty
    if (formData._hp) {
      setStatus('success') // silently ignore bot submissions
      return
    }
    if (!hasValidEndpoint) {
      setStatus('not-configured')
      return
    }

    setStatus('submitting')
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          project_type: formData.projectType,
          location: formData.location,
          budget: formData.budget,
          message: formData.message,
        }),
      })
      if (response.ok) {
        setStatus('success')
      } else {
        throw new Error('Submission failed')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className={className}>
        <div className="text-center">
          <div className="w-12 h-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-4">
            &#10003;
          </div>
          <h3 className="text-lg font-bold text-[var(--color-foreground)]">
            Thank you!
          </h3>
          <p className="mt-2 text-[var(--color-muted)]">
            We've received your enquiry and will get back to you soon.
          </p>
        </div>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Button variant="outline" onClick={() => setStatus('idle')}>
            Send another message
          </Button>
          <WhatsAppButton context="form follow-up" label="Or chat on WhatsApp" variant="primary" size="sm" />
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={className} noValidate>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-[var(--color-foreground)]">
            Full name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange('name')}
            className="input-field"
            placeholder="Your name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && (
            <p id="name-error" className="text-[var(--color-error)] text-sm">{errors.name}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-[var(--color-foreground)]">
            Phone number
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange('phone')}
            className="input-field"
            placeholder="e.g. 918806206695"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
          />
          {errors.phone && (
            <p id="phone-error" className="text-[var(--color-error)] text-sm">{errors.phone}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="contact-email" className="block text-sm font-medium text-[var(--color-foreground)]">
          Email address
        </label>
        <input
          id="contact-email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange('email')}
          className="input-field"
          placeholder="you@example.com"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errors.email && (
          <p id="email-error" className="text-[var(--color-error)] text-sm">{errors.email}</p>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-[var(--color-foreground)]">
            Project type
          </label>
          <select
            name="projectType"
            value={formData.projectType}
            onChange={handleChange('projectType')}
            className="input-field"
            aria-invalid={!!errors.projectType}
          >
            <option value="">Select a project type</option>
            {projectTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {errors.projectType && (
            <p className="text-[var(--color-error)] text-sm">{errors.projectType}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-[var(--color-foreground)]">
            Budget range
          </label>
          <select
            name="budget"
            value={formData.budget}
            onChange={handleChange('budget')}
            className="input-field"
          >
            <option value="">Select a budget range</option>
            {budgetRanges.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-[var(--color-foreground)]">
          Location / service area
        </label>
        <input
          type="text"
          name="location"
          value={formData.location}
          onChange={handleChange('location')}
          className="input-field"
          placeholder="e.g. Pithan, Sambhaji Nagar, Jalna"
          aria-invalid={!!errors.location}
          aria-describedby={errors.location ? 'location-error' : undefined}
        />
        {errors.location && (
          <p id="location-error" className="text-[var(--color-error)] text-sm">{errors.location}</p>
        )}
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-[var(--color-foreground)]">
          Message
        </label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange('message')}
          className="input-field"
          rows="4"
          placeholder="Tell us about your project"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
        {errors.message && (
          <p id="message-error" className="text-[var(--color-error)] text-sm">{errors.message}</p>
        )}
      </div>

      {/* Honeypot — hidden from users */}
      <div className="sr-only">
        <label htmlFor="hp">Leave this empty</label>
        <input id="hp" name="_hp" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-end">
        <Link
          to="/"
          className="text-sm text-[var(--color-muted-foreground)] hover:underline"
        >
          Back to home
        </Link>
        <Button type="submit" variant="accent" disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Sending…' : 'Send message'}
        </Button>
      </div>
      {status === 'not-configured' && (
        <div
          className="mt-5 rounded-lg border border-[var(--color-accent)]/40 bg-[var(--color-accent)]/5 p-4 text-sm text-[var(--color-foreground)]"
          role="alert"
        >
          <p>
            The online form is not set up yet. Please call{' '}
            <a className="font-semibold underline" href={`tel:${business.phone}`}>
              {business.phone}
            </a>{' '}
            or contact us on WhatsApp.
          </p>
          <WhatsAppButton
            context="contact form setup"
            label="Message us on WhatsApp"
            variant="outline"
            size="sm"
            className="mt-3"
          />
        </div>
      )}
      {status === 'error' && (
        <div
          className="mt-5 rounded-lg border border-red-500/40 bg-red-500/5 p-4 text-sm text-[var(--color-foreground)]"
          role="alert"
        >
          <p>
            We couldn’t send your message. Please try again or call{' '}
            <a className="font-semibold underline" href={`tel:${business.phone}`}>
              {business.phone}
            </a>
            .
          </p>
          <WhatsAppButton
            context="contact form delivery issue"
            label="Message us on WhatsApp"
            variant="outline"
            size="sm"
            className="mt-3"
          />
        </div>
      )}
    </form>
  )
}
