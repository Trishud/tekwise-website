import { CaretDown } from '@phosphor-icons/react'

const FAQS = [
  {
    question: 'How does Tekwise monitor cold chain temperatures on refrigerated trucks?',
    answer:
      'Tekwise installs calibrated multi-zone wireless or wired temperature probes, door-open sensors, and refrigeration unit monitors. The portal logs continuous cabin temperatures, triggers instant threshold excursion alerts, and stamps exact cargo temperatures at every customer delivery geofence.',
  },
  {
    question: 'How accurate are Tekwise fuel monitoring sensors?',
    answer:
      'Our calibrated capacitive fuel level sensors achieve up to 99.2% volumetric accuracy. They filter road slosh and terrain vibration to distinguish legitimate fuel station refills from unauthorized fuel siphoning or sudden tank drains.',
  },
  {
    question: 'Can Tekwise import daily delivery routes from Excel spreadsheets?',
    answer:
      'Yes. Operations teams can upload daily multi-sheet Excel or CSV dispatch manifests using custom templates. The platform automatically matches stops to customer geofences and tracks arrival time, stop duration, drop-point temperature, and missed deliveries.',
  },
  {
    question: 'How does the Tekwise Field Visits Android app work for drivers and sales clerks?',
    answer:
      'The Android app supports dedicated modes for drivers (route start and end sign-off) and sales clerks or delivery executives (store check-ins, drop comments, and missed stop reasons), plus an incoming video call queue for live control-room technical support.',
  },
  {
    question: 'Does Tekwise monitor stationary cold rooms and server rooms?',
    answer:
      'Yes. Tekwise deploys cost-effective wireless IoT temperature and humidity sensors across cold storage warehouses, clinics, data centers, and server rooms to eliminate paper logs and alert teams before cooling failures cause damage.',
  },
  {
    question: 'How does Tekwise fleet self-onboarding work?',
    answer:
      'Fleet managers can onboard vehicles, trackers, and new sub-organizations directly through the portal without waiting on manual backend setup. You can register compatible GPS devices by QR code or IMEI, apply automated fuel and temperature sensor calibration profiles, bulk-import customer geofences and routes from Excel, and invite dispatchers, drivers, and sales clerks with role-based access. Technician-assisted fitment is also available across Kenya and East Africa.',
  },
  {
    question: 'Can Tekwise integrate with existing GPS hardware on our fleet?',
    answer:
      'Yes. Tekwise supports multi-protocol GPS hardware and server-to-server cloud synchronization, allowing fleets to migrate vehicles, calibrated sensors, and customer geofences without replacing compatible trackers.',
  },
  {
    question: 'Does Tekwise include fleet maintenance, DVIR inspections, and fuel receipt logging?',
    answer:
      'Yes. Our Fleet Maintenance & Service module automates odometer- and engine-hour-based service reminders, mobile pre-trip DVIR checklists, workshop work orders, and manual fuel receipt entries reconciled against calibrated GPS fuel probes.',
  },
  {
    question: 'Does Tekwise offer AI video telematics, route optimization, compliance, and TMS?',
    answer:
      'Yes. Tekwise provides 4G MDVR/dashcam live streaming with ADAS/DMS fatigue and distraction alerts, multi-stop route optimization, Transport Management (TMS) trip dispatch and billing, and automated regulatory compliance alerts for NTSA, insurance, speed governors, and cold-chain audits.',
  },
] as const

export function FaqSection() {
  return (
    <section id="faq" className="border-t border-slate-200/80 bg-[#F8FAFC] py-20 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Frequently asked questions.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Clear answers on sensor accuracy, route dispatch, mobile apps, and deployment across
            Kenya and East Africa.
          </p>
        </div>

        <div className="mt-10 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
          {FAQS.map((item) => (
            <details key={item.question} className="group p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold text-slate-900 marker:content-none">
                <span>{item.question}</span>
                <CaretDown
                  size={18}
                  weight="bold"
                  aria-hidden="true"
                  className="shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180 group-open:text-[#464DA0]"
                />
              </summary>
              <p className="mt-3.5 max-w-[68ch] text-sm leading-relaxed text-slate-600 sm:text-base">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
