import { motion, useReducedMotion } from 'motion/react'
import {
  CheckCircle,
  Broadcast,
  DeviceMobileCamera,
  VideoCamera,
  Wrench,
} from '@phosphor-icons/react'

export function SolutionsBento() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="solutions" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Integrated M2M fleet, cold chain, and remote IoT solutions.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            From refrigerated trucks and paperless cold storage to 99.2%-accurate fuel probes,
            server room sensors, and mobile field execution, all managed in one Tekwise platform.
          </p>
        </div>

        {/* 4-cell asymmetric bento grid: 2+2 varied visual density & surfaces */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Cell 1: Cold Chain — Wide feature card with real photo & sub-brand logo */}
          <motion.article
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-[#F0F9FF] lg:col-span-7"
          >
            <div className="p-7 sm:p-8">
              <div className="inline-flex rounded-xl bg-white px-3.5 py-2 shadow-xs ring-1 ring-slate-200/80">
                <img
                  src="./images/tekwise-coldchain-logo.png"
                  alt="Tekwise End-to-End Cold Chain Monitoring"
                  className="h-9 w-auto"
                  width={150}
                  height={55}
                />
              </div>
              <h3 className="mt-5 text-2xl font-bold tracking-tight text-slate-900">
                Cold Chain &amp; Wireless Cold Storage IoT
              </h3>
              <p className="mt-2.5 max-w-[54ch] text-sm leading-relaxed text-slate-600 sm:text-base">
                Eliminate manual paper recording across reefer trucks, cold rooms, and server rooms
                with wireless temperature and humidity sensors plus drop-point arrival logs.
              </p>
              <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {[
                  'Live drop-point temperature stamps',
                  'Chilled & frozen excursion alerts',
                  'Cold room & data center sensors',
                  'Multi-compartment reefer tracking',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm font-medium text-slate-800">
                    <CheckCircle size={17} weight="fill" className="shrink-0 text-[#26A7A2]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="px-7 pb-0 sm:px-8">
              <img
                src="./images/cold-chain-bay.jpg"
                alt="Temperature-controlled cold chain distribution hub and reefer loading bay"
                className="aspect-[16/9] w-full rounded-t-xl border-x border-t border-slate-200/80 object-cover"
                loading="lazy"
                width={960}
                height={540}
              />
            </div>
          </motion.article>

          {/* Cell 2: Fuel Intelligence — Vertical card with fuel logo & depot photo */}
          <motion.article
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white lg:col-span-5"
          >
            <div className="p-7 sm:p-8">
              <div className="inline-flex rounded-xl bg-slate-50 px-3.5 py-2 ring-1 ring-slate-200/80">
                <img
                  src="./images/tekwise-fuel-logo.png"
                  alt="Tekwise Fuel Monitoring"
                  className="h-8 w-auto"
                  width={130}
                  height={48}
                />
              </div>
              <h3 className="mt-5 text-2xl font-bold tracking-tight text-slate-900">
                Advanced Fuel Management
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                Up to 99.2% sensor accuracy to stop unauthorized siphoning, verify every refill, and
                generate custom consumption reports across commercial trucks and generators.
              </p>
            </div>
            <div className="p-4 pt-0 sm:p-6 sm:pt-0">
              <img
                src="./images/fuel-depot.jpg"
                alt="Commercial heavy-duty transport trucks lined up at a fleet logistics depot"
                className="aspect-[4/3] w-full rounded-xl object-cover"
                loading="lazy"
                width={800}
                height={600}
              />
            </div>
          </motion.article>

          {/* Cell 3: Connected M2M Fleet & Cloud Sync */}
          <motion.article
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#27AAE1]/15 text-[#0369A1]">
                <Broadcast size={24} weight="duotone" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-xl font-bold tracking-tight text-slate-900">
                Connected Fleet &amp; Multi-Protocol Cloud Sync
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Real-time M2M tracking with server-to-server cloud sync, bulk geofence
                imports, automated arrival/duration logs, and server room IoT monitoring.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-200 pt-5">
              {['Multi-Protocol Sync', 'Bulk Geofences', 'Missed Stop Alerts', 'Server Room IoT'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs text-slate-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.article>

          {/* Cell 4: Field Force Mobile App & Control Room Video */}
          <motion.article
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="flex flex-col justify-between rounded-2xl border border-[#464DA0]/20 bg-[#464DA0]/[0.05] p-7 sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#464DA0] text-white">
                <DeviceMobileCamera size={24} weight="duotone" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-xl font-bold tracking-tight text-slate-900">
                Self-Onboarding, Field Force App, Excel Dispatch &amp; Control Room Video
              </h3>
              <p className="mt-2.5 max-w-[62ch] text-sm leading-relaxed text-slate-600">
                Onboard fleets and sub-organizations in minutes with QR/IMEI tracker registration
                and bulk Excel imports, empower drivers and sales clerks on Android, and connect
                field teams directly to your control room via live video support.
              </p>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-3 border-t border-[#464DA0]/15 pt-5 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#464DA0]">
                  Self-Onboarding
                </p>
                <p className="mt-1 text-sm text-slate-700">QR/IMEI setup &amp; instant sub-orgs</p>
              </div>
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#464DA0]">
                  Dispatch
                </p>
                <p className="mt-1 text-sm text-slate-700">Custom Excel route templates</p>
              </div>
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#464DA0]">
                  Field App
                </p>
                <p className="mt-1 text-sm text-slate-700">Driver &amp; sales clerk check-ins</p>
              </div>
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#464DA0]">
                  Video Support
                </p>
                <p className="mt-1 text-sm text-slate-700">Control-room video call queue</p>
              </div>
            </div>
          </motion.article>

          {/* Cell 5: AI Video Telematics & Fleet Compliance */}
          <motion.article
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 sm:p-8 lg:col-span-6"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#464DA0]/10 text-[#464DA0]">
                <VideoCamera size={24} weight="duotone" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-xl font-bold tracking-tight text-slate-900">
                AI Video Telematics &amp; Fleet Compliance
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Stream 4G dashcams and MDVRs live with ADAS/DMS fatigue and distraction alerts,
                event-triggered video clips, and automated NTSA, insurance, speed governor, and
                HACCP cold-chain compliance tracking.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-200 pt-5">
              {['4G Live Dashcams', 'ADAS & DMS AI', 'NTSA & Insurance Renewals', 'HACCP Audit PDFs'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.article>

          {/* Cell 6: Fleet Maintenance, Route Optimization & TMS */}
          <motion.article
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F0FDF9] p-7 sm:p-8 lg:col-span-6"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#26A7A2]/15 text-[#0F766E]">
                <Wrench size={24} weight="duotone" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-xl font-bold tracking-tight text-slate-900">
                Fleet Maintenance, Route Optimization &amp; TMS
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Manage preventive service schedules, mobile DVIR inspections, work orders, and
                manual fuel receipt audits alongside automated route optimization, trip billing,
                and proof-of-delivery Transport Management (TMS).
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2 border-t border-[#26A7A2]/20 pt-5">
              {['Preventive Maintenance', 'DVIR & Work Orders', 'Route Optimization', 'TMS & Trip Billing'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-[#26A7A2]/25 bg-white px-2.5 py-1 font-mono text-xs text-slate-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  )
}
