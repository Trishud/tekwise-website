import { motion, useReducedMotion } from 'motion/react'
import {
  ArrowRight,
  ArrowUpRight,
  ThermometerCold,
  GasPump,
  MapPinLine,
  DeviceMobile,
  VideoCamera,
  Wrench,
  RocketLaunch,
} from '@phosphor-icons/react'
import { CAPABILITY_PILLARS, SITE_CONFIG } from '../data/content'

const PILLAR_ICONS = [
  ThermometerCold,
  GasPump,
  MapPinLine,
  DeviceMobile,
  VideoCamera,
  Wrench,
  RocketLaunch,
]

export function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="top" className="border-b border-slate-200/80 bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 lg:px-8 lg:pb-16 lg:pt-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column — Max 4 text elements per layout discipline */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#26A7A2]">
              Fleet Telematics &amp; Cold Chain IoT · Kenya
            </p>

            <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
              Smarter fleet control from depot to drop point.
            </h1>

            <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-slate-600 sm:text-lg">
              Real-time cold chain compliance, calibrated fuel intelligence, and GPS route
              visibility engineered for commercial fleets across East Africa.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#464DA0] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#383e85] active:scale-[0.98]"
              >
                Book a Demo
                <ArrowRight size={16} weight="bold" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 transition-all hover:border-[#26A7A2] hover:text-[#0F172A] active:scale-[0.98]"
              >
                Client Login
                <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right Visual Column */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: 'easeOut', delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-900 shadow-[0_20px_50px_rgba(15,23,42,0.10)]">
              <img
                src="./images/hero-fleet.jpg"
                alt="Refrigerated commercial transport truck on an East African highway at dawn"
                className="aspect-[16/10] w-full object-cover"
                width={1280}
                height={800}
                fetchPriority="high"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-slate-950/95 px-5 py-3 text-xs text-slate-200">
                <span className="inline-flex items-center gap-2 font-mono">
                  <span className="h-2 w-2 rounded-full bg-[#26A7A2]" aria-hidden="true" />
                  LIVE TELEMETRY READY
                </span>
                <span className="font-mono text-slate-400">
                  GPS · Cold Chain · Fuel Probes · Self-Onboarding
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Dedicated Capability Band directly beneath hero */}
        <div className="mt-12 grid grid-cols-1 gap-5 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {CAPABILITY_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length]
            return (
              <div key={pillar.label} className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#26A7A2]/10 text-[#26A7A2]">
                  <Icon size={20} weight="duotone" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-slate-900">{pillar.label}</h2>
                  <p className="mt-0.5 text-sm leading-snug text-slate-600">{pillar.detail}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
