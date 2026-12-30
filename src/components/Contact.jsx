import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, AlertCircle } from 'lucide-react'
import { BRAND } from '../data/gymData'
import { Reveal, SectionHeader } from './MotionPrimitives'

const PLAN_OPTIONS = [
  'Free Trial Session',
  'BASIC — ₹999 / Month',
  'PRO — ₹1,999 / Month',
  'ELITE — ₹3,499 / Month',
  'Annual Offer — ₹7,999 / Year',
]

export default function Contact({ selectedPlan, onPlanChange }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  })
  const activePlan = selectedPlan || 'PRO — ₹1,999 / Month'
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [statusMessage, setStatusMessage] = useState('')

  const validate = () => {
    const errs = {}
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errs.name = 'Please enter your full name.'
    }
    const phoneDigits = formData.phone.replace(/\D/g, '')
    if (phoneDigits.length < 10) {
      errs.phone = 'Please enter a valid 10-digit phone number.'
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email.trim())) {
      errs.email = 'Please enter a valid email address.'
    }
    if (!formData.message.trim() || formData.message.trim().length < 8) {
      errs.message = 'Please share a brief note about your fitness goal.'
    }
    return errs
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setStatus('submitting')
    setStatusMessage('')

    // Real API submission when endpoint is configured
    if (BRAND.formEndpoint) {
      try {
        const res = await fetch(BRAND.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...formData, plan: activePlan }),
        })
        if (!res.ok) throw new Error('Submission failed')
        setStatus('success')
        setStatusMessage(
          'Thank you! Your inquiry has been received. Our concierge team will contact you shortly.'
        )
        setFormData({
          name: '',
          phone: '',
          email: '',
          message: '',
        })
      } catch {
        setStatus('error')
        setStatusMessage(
          'Unable to submit right now. Please try WhatsApp or call us directly.'
        )
      }
      return
    }

    // Honest demo-mode confirmation when no backend endpoint is configured
    await new Promise((resolve) => setTimeout(resolve, 650))
    setStatus('success')
    setStatusMessage(
      'Demo mode: your form passed validation and is ready to send. Connect a backend or Formspree URL in src/data/gymData.js to enable live delivery.'
    )
    setFormData({
      name: '',
      phone: '',
      email: '',
      message: '',
    })
  }

  const inputBase = (hasError) =>
    `w-full rounded-xl border bg-[#0C0E0E] px-4 py-3.5 text-sm text-white placeholder-[#686868] outline-none transition-colors duration-200 ${
      hasError
        ? 'border-red-500/80 focus:border-red-400'
        : 'border-white/12 focus:border-[#C6FF3D]'
    }`

  return (
    <section
      id="contact"
      className="relative overflow-x-clip bg-[#0C0E0E] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          label="GET IN TOUCH"
          title="YOUR NEXT CHAPTER STARTS HERE."
          subtitle="Book a private club tour, claim your free trial session, or speak directly with a performance advisor."
        />

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Location Details + Map */}
          <div className="space-y-6 lg:col-span-5">
            <Reveal>
              <div className="space-y-5 rounded-2xl border border-white/10 bg-[#111313] p-7">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#C6FF3D]/12 text-[#C6FF3D]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-heading text-[11px] font-bold tracking-[0.2em] text-[#C6FF3D] uppercase">
                      Club Address
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#E2E2E2]">
                      {BRAND.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#C6FF3D]/12 text-[#C6FF3D]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-heading text-[11px] font-bold tracking-[0.2em] text-[#C6FF3D] uppercase">
                      Phone
                    </p>
                    <a
                      href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}
                      className="mt-1 block text-sm text-[#E2E2E2] transition-colors hover:text-[#C6FF3D]"
                    >
                      {BRAND.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#C6FF3D]/12 text-[#C6FF3D]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-heading text-[11px] font-bold tracking-[0.2em] text-[#C6FF3D] uppercase">
                      Email
                    </p>
                    <a
                      href={`mailto:${BRAND.email}`}
                      className="mt-1 block text-sm text-[#E2E2E2] transition-colors hover:text-[#C6FF3D]"
                    >
                      {BRAND.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#C6FF3D]/12 text-[#C6FF3D]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-heading text-[11px] font-bold tracking-[0.2em] text-[#C6FF3D] uppercase">
                      Opening Hours
                    </p>
                    <div className="mt-1 space-y-1">
                      {BRAND.hours.map((h) => (
                        <p key={h.days} className="text-sm text-[#E2E2E2]">
                          <span className="text-[#A1A1A1]">{h.days}:</span> {h.time}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Google Maps Embed */}
            <Reveal delay={0.12}>
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111313]">
                <iframe
                  title="IronVault Fitness Location Map"
                  src={BRAND.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[260px] w-full grayscale invert-[90%] contrast-125"
                />
              </div>
            </Reveal>
          </div>

          {/* Right: Validated Contact Form */}
          <Reveal delay={0.15} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-white/10 bg-[#111313] p-7 sm:p-10"
            >
              <div className="mb-8 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-3xl tracking-wide text-white sm:text-4xl">
                    REQUEST A CALL BACK
                  </h3>
                  <p className="mt-1 text-sm text-[#A1A1A1]">
                    Fill in your details and we’ll tailor your first session.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-heading text-[11px] font-semibold tracking-[0.18em] text-[#CFCFCF] uppercase"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Arjun Mehta"
                    className={inputBase(errors.name)}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-2 block font-heading text-[11px] font-semibold tracking-[0.18em] text-[#CFCFCF] uppercase"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className={inputBase(errors.phone)}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-red-400">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-heading text-[11px] font-semibold tracking-[0.18em] text-[#CFCFCF] uppercase"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={inputBase(errors.email)}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-plan"
                    className="mb-2 block font-heading text-[11px] font-semibold tracking-[0.18em] text-[#CFCFCF] uppercase"
                  >
                    Interested Plan
                  </label>
                  <select
                    id="contact-plan"
                    name="plan"
                    value={activePlan}
                    onChange={(e) => onPlanChange?.(e.target.value)}
                    className={inputBase(false)}
                  >
                    {PLAN_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#111313] text-white">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-heading text-[11px] font-semibold tracking-[0.18em] text-[#CFCFCF] uppercase"
                >
                  Message / Fitness Goal *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us what you want to achieve in the next 90 days..."
                  className={inputBase(errors.message)}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>
                )}
              </div>

              {status === 'success' && (
                <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#C6FF3D]/40 bg-[#C6FF3D]/10 p-4 text-sm text-[#E9FFB0]">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#C6FF3D]" />
                  <p>{statusMessage}</p>
                </div>
              )}

              {status === 'error' && (
                <div className="mt-6 flex items-start gap-3 rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-300">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                  <p>{statusMessage}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#C6FF3D] px-8 py-4 font-heading text-xs font-bold tracking-[0.18em] text-[#080909] uppercase transition-all duration-300 hover:bg-white hover:shadow-[0_0_28px_rgba(198,255,61,0.45)] disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm"
              >
                <Send className="h-4 w-4" />
                {status === 'submitting' ? 'Validating Request...' : 'Send Inquiry'}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
