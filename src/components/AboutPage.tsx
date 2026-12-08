import { ArrowLeft, ArrowRight, CheckCircle, ShieldCheck, Cpu, Headset } from '@phosphor-icons/react'
import { SITE_CONFIG } from '../data/content'

interface AboutPageProps {
  onNavigateHome: (sectionHash?: string) => void
}

const PRINCIPLES = [
  {
    icon: Cpu,
    title: 'Hardware-to-Cloud Accountability',
    description:
      'We do not just resell software logins. Our engineers install, calibrate, and verify every GPS unit, capacitive fuel probe, and wireless temperature sensor so your telemetry reflects physical reality.',
  },
  {
    icon: ShieldCheck,
    title: 'Paperless Compliance & Auditability',
    description:
      'Manual temperature clipboards and estimated fuel logs hide costly losses. We replace guesswork with timestamped, geofence-verified thermal and volumetric records.',
  },
  {
    icon: Headset,
    title: 'Responsive Local Technical Support',
    description:
      'Commercial fleets operate around the clock. Based in Nairobi and serving East Africa, our team guarantees hands-on onboarding, rapid sensor servicing, and continuous operational support.',
  },
] as const

export function AboutPage({ onNavigateHome }: AboutPageProps) {
  return (
    <article className="bg-[#F8FAFC] py-14 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigateHome()}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#464DA0] transition-colors hover:text-[#26A7A2]"
        >
          <ArrowLeft size={16} weight="bold" aria-hidden="true" />
          Back to Home
        </button>

        <header className="mt-8 border-b border-slate-200 pb-10">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#26A7A2]">
            About Tekwise Smart Solutions
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Driven by innovation in M2M fleet &amp; cold chain IoT.
          </h1>
          <p className="mt-5 max-w-[64ch] text-lg leading-relaxed text-slate-600">
            Tekwise Smart Solutions provides integrated M2M fleet monitoring, wireless cold chain
            traceability, and precision fuel intelligence for transportation, distribution, and
            critical facilities across Kenya and East Africa.
          </p>
        </header>

        <section className="mt-10 space-y-5 text-base leading-relaxed text-slate-700">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Who We Are</h2>
          <p>
            Commercial fleets and temperature-sensitive supply chains in East Africa face tough
            operating realities: long transport corridors, high fuel costs, strict dairy and
            pharmaceutical quality standards, and complex multi-stop daily delivery schedules.
          </p>
          <p>
            Tekwise bridges industrial IoT hardware with practical dispatch software. By combining
            calibrated on-vehicle and wireless facility sensors with automated Excel route imports,
            dedicated client sub-organizations, and our Android Field Visits app, we give operations
            managers real-time visibility and control from depot loading to final drop point.
          </p>
        </section>

        <section className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PRINCIPLES.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#26A7A2]/12 text-[#26A7A2]">
                  <Icon size={22} weight="duotone" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            )
          })}
        </section>

        <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-7 sm:p-9">
          <h2 className="text-xl font-bold text-slate-900">Core Areas of Expertise</h2>
          <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              'Reefer truck & cold storage temperature traceability',
              'Capacitive fuel probes calibrated to 99.2% accuracy',
              'Connected M2M GPS tracking & bulk geofencing',
              'Instant fleet self-onboarding & client sub-organizations',
              'Custom Excel route dispatch & missed-stop analytics',
              'Driver & sales clerk Android field visits app',
              'Live control-room technician video support queue',
              'Data center & server room wireless IoT sensing',
            ].map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                <CheckCircle size={18} weight="fill" className="mt-0.5 shrink-0 text-[#26A7A2]" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-6">
            <button
              type="button"
              onClick={() => onNavigateHome('#contact')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#464DA0] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#383e85]"
            >
              Book a Demo
              <ArrowRight size={15} weight="bold" aria-hidden="true" />
            </button>
            <span className="text-sm text-slate-600">
              {SITE_CONFIG.location} · {SITE_CONFIG.email}
            </span>
          </div>
        </section>
      </div>
    </article>
  )
}
