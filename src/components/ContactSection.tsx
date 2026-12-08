import { useState, type FormEvent } from 'react'
import { EnvelopeSimple, Phone, WhatsappLogo, MapPin, CheckCircle } from '@phosphor-icons/react'
import { SITE_CONFIG } from '../data/content'

const INTEREST_OPTIONS = [
  'Cold Chain Monitoring',
  'Fuel Intelligence & Probes',
  'GPS Fleet & Geofencing',
  'Full Suite + Field Visits App',
] as const

export function ContactSection() {
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [phone, setPhone] = useState('')
  const [fleetSize, setFleetSize] = useState('')
  const [interest, setInterest] = useState<string>(INTEREST_OPTIONS[0])
  const [notes, setNotes] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity()
      return
    }

    const messageLines = [
      `Hello Tekwise, I would like to book a demo.`,
      `Name: ${name.trim()}`,
      `Company: ${company.trim()}`,
      `Phone: ${phone.trim()}`,
      fleetSize.trim() ? `Fleet Size: ${fleetSize.trim()} vehicles` : '',
      `Primary Interest: ${interest}`,
      notes.trim() ? `Notes: ${notes.trim()}` : '',
    ].filter(Boolean)

    const waUrl = `https://wa.me/254721276099?text=${encodeURIComponent(messageLines.join('\n'))}`
    setSubmitted(true)
    window.open(waUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="contact" className="border-t border-slate-200/80 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Info Column */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Book a live fleet demo with our Kenya team.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Tell us about your vehicles, cold-chain cargo, or fuel challenges. We will walk you
              through a live portal environment tailored to your fleet.
            </p>

            <div className="mt-8 space-y-4 border-t border-slate-200 pt-8">
              <a
                href={SITE_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 transition-colors hover:border-[#26A7A2]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#26A7A2]/15 text-[#0F766E]">
                  <WhatsappLogo size={22} weight="duotone" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    WhatsApp Direct
                  </p>
                  <p className="text-sm font-semibold text-slate-900">{SITE_CONFIG.phoneDisplay}</p>
                </div>
              </a>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 transition-colors hover:border-[#26A7A2]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#464DA0]/10 text-[#464DA0]">
                  <EnvelopeSimple size={22} weight="duotone" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Email
                  </p>
                  <p className="text-sm font-semibold text-slate-900">{SITE_CONFIG.email}</p>
                </div>
              </a>

              <a
                href={SITE_CONFIG.phoneHref}
                className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 transition-colors hover:border-[#26A7A2]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#27AAE1]/15 text-[#0369A1]">
                  <Phone size={22} weight="duotone" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Phone
                  </p>
                  <p className="text-sm font-semibold text-slate-900">{SITE_CONFIG.phoneDisplay}</p>
                </div>
              </a>

              <div className="flex items-center gap-3.5 px-1 pt-2 text-sm text-slate-600">
                <MapPin size={18} weight="duotone" className="shrink-0 text-[#26A7A2]" aria-hidden="true" />
                <span>{SITE_CONFIG.location}</span>
              </div>
            </div>
          </div>

          {/* Right Accessible Form Column */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              aria-labelledby="demo-form-heading"
              className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8"
            >
              <h3 id="demo-form-heading" className="text-lg font-bold text-slate-900">
                Request Your Demo
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Submitting opens a pre-filled WhatsApp message directly with our solutions engineer.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="demo-name" className="text-sm font-semibold text-slate-800">
                    Full name <span className="text-red-600" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="demo-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    enterKeyHint="next"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#26A7A2] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="demo-company" className="text-sm font-semibold text-slate-800">
                    Company / Fleet name <span className="text-red-600" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="demo-company"
                    name="organization"
                    type="text"
                    required
                    autoComplete="organization"
                    enterKeyHint="next"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Your company or fleet name"
                    className="rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#26A7A2] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="demo-phone" className="text-sm font-semibold text-slate-800">
                    Phone or WhatsApp <span className="text-red-600" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="demo-phone"
                    name="tel"
                    type="tel"
                    required
                    autoComplete="tel"
                    inputMode="tel"
                    enterKeyHint="next"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone or WhatsApp number"
                    className="rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#26A7A2] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="demo-fleet" className="text-sm font-semibold text-slate-800">
                    Approximate fleet size
                  </label>
                  <input
                    id="demo-fleet"
                    name="fleetSize"
                    type="text"
                    inputMode="numeric"
                    enterKeyHint="next"
                    value={fleetSize}
                    onChange={(e) => setFleetSize(e.target.value)}
                    placeholder="Number of vehicles"
                    className="rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#26A7A2] focus:outline-none"
                  />
                </div>
              </div>

              {/* 4 exclusive choices -> visible radio buttons per Modern Web Guidance */}
              <fieldset className="mt-6">
                <legend className="text-sm font-semibold text-slate-800">Primary focus</legend>
                <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {INTEREST_OPTIONS.map((option) => (
                    <label
                      key={option}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm transition-colors ${
                        interest === option
                          ? 'border-[#464DA0] bg-[#464DA0]/[0.06] font-semibold text-slate-900'
                          : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                      }`}
                    >
                      <input
                        type="radio"
                        name="interest"
                        value={option}
                        checked={interest === option}
                        onChange={() => setInterest(option)}
                        className="h-4 w-4 accent-[#464DA0]"
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="mt-5 flex flex-col gap-1.5">
                <label htmlFor="demo-notes" className="text-sm font-semibold text-slate-800">
                  Additional details (optional)
                </label>
                <textarea
                  id="demo-notes"
                  name="notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share vehicle types, temperature range requirements, or current tracking setup."
                  className="rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#26A7A2] focus:outline-none"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#464DA0] px-6 py-3 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#383e85] active:scale-[0.98]"
                >
                  Book a Demo
                </button>
                <p className="text-xs text-slate-500">
                  Or email directly:{' '}
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="font-semibold text-slate-700 underline decoration-slate-300 underline-offset-2 hover:text-[#464DA0]"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </p>
              </div>

              <div aria-live="polite" className="mt-4">
                {submitted && (
                  <p className="inline-flex items-center gap-2 rounded-lg border border-[#26A7A2]/30 bg-[#26A7A2]/10 px-3.5 py-2 text-sm font-medium text-[#0F766E]">
                    <CheckCircle size={18} weight="fill" aria-hidden="true" />
                    Demo request prepared in WhatsApp. You can also email {SITE_CONFIG.email}.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
