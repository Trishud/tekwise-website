import { ArrowLeft } from '@phosphor-icons/react'
import { SITE_CONFIG } from '../data/content'

interface LegalPageProps {
  onNavigateHome: (sectionHash?: string) => void
}

export function PrivacyPage({ onNavigateHome }: LegalPageProps) {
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

        <header className="mt-8 border-b border-slate-200 pb-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#26A7A2]">
            Legal &amp; Data Protection
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-slate-500">
            Effective Date: December 2026 · Aligned with the Kenya Data Protection Act, 2019 (KDPA)
          </p>
        </header>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-slate-700 sm:text-base">
          <section>
            <h2 className="text-lg font-bold text-slate-900">1. Overview &amp; Scope</h2>
            <p className="mt-2">
              {SITE_CONFIG.brandName} (&ldquo;Tekwise&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) respects
              your privacy and is committed to protecting personal and operational data in accordance
              with the Kenya Data Protection Act, 2019 and guidance issued by the Office of the Data
              Protection Commissioner (ODPC). This policy explains how we collect, use, and safeguard
              information across our website ({SITE_CONFIG.domain}), fleet telematics portal, IoT
              monitoring services, and Field Visits mobile application.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">2. Information We Collect</h2>
            <ul className="mt-2 list-disc space-y-2 pl-5">
              <li>
                <strong>Website &amp; Demo Inquiries:</strong> Contact details you voluntarily provide
                when booking a demo or emailing us (name, company name, phone/WhatsApp number, fleet
                size, and inquiry notes).
              </li>
              <li>
                <strong>Fleet &amp; IoT Telemetry Data:</strong> On behalf of our enterprise
                customers, our hardware and cloud platform process vehicle GPS coordinates, speed,
                ignition status, calibrated temperature/humidity readings, door-open events, and fuel
                tank volume telemetry.
              </li>
              <li>
                <strong>Mobile App Data:</strong> Authorized drivers and field staff using the
                Tekwise Field Visits Android app submit route check-ins, delivery timestamps, stop
                comments, and optional technical support video sessions initiated with their
                organization&rsquo;s control room.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              3. Data Controller vs. Data Processor Roles
            </h2>
            <p className="mt-2">
              For website inquiries and direct customer billing/support records, Tekwise acts as the{' '}
              <strong>Data Controller</strong>. For operational fleet GPS, sensor telemetry, and
              driver/field-staff records processed inside a client&rsquo;s portal organization, our
              enterprise client is the Data Controller and Tekwise acts strictly as a{' '}
              <strong>Data Processor</strong> under our service agreement.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">4. How We Use Data</h2>
            <p className="mt-2">
              We use collected information solely to deliver and maintain fleet tracking, cold chain
              compliance reporting, fuel theft alerting, field-force dispatch, customer support, and
              requested product demonstrations. We do not sell, rent, or trade your personal or fleet
              telemetry data to third-party advertisers.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">5. Data Security &amp; Retention</h2>
            <p className="mt-2">
              Telemetry and account data are transmitted over encrypted HTTPS/TLS channels and
              isolated within role-based client sub-organizations. We retain inquiry records and
              fleet history only for as long as required to fulfill contractual obligations,
              regulatory cold-chain audit periods, or applicable Kenyan law.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">6. Your Rights &amp; Contact</h2>
            <p className="mt-2">
              Under the Kenya Data Protection Act, 2019, you have the right to request access,
              correction, restriction, or deletion of your personal data. To exercise these rights or
              raise a privacy question, contact us at{' '}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-semibold text-[#464DA0] underline underline-offset-2"
              >
                {SITE_CONFIG.email}
              </a>{' '}
              or call {SITE_CONFIG.phoneDisplay}.
            </p>
          </section>
        </div>
      </div>
    </article>
  )
}
