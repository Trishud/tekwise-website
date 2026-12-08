import { useEffect, useState } from 'react'
import {
  ThermometerCold,
  GasPump,
  Path,
  VideoCamera,
  Wrench,
  ShieldCheck,
  RocketLaunch,
  Cpu,
  ArrowRight,
} from '@phosphor-icons/react'
import { PLATFORM_MODULES, type PlatformModule } from '../data/content'

const TAB_ICONS = {
  'cold-chain': ThermometerCold,
  fuel: GasPump,
  routes: Path,
  video: VideoCamera,
  maintenance: Wrench,
  compliance: ShieldCheck,
  onboarding: RocketLaunch,
  remote: Cpu,
} as const

function getInitialModule(): PlatformModule['id'] {
  if (typeof window === 'undefined') return 'cold-chain'
  const param = new URLSearchParams(window.location.search).get('module')
  if (
    param === 'cold-chain' ||
    param === 'fuel' ||
    param === 'routes' ||
    param === 'video' ||
    param === 'maintenance' ||
    param === 'compliance' ||
    param === 'onboarding' ||
    param === 'remote'
  ) {
    return param
  }
  return 'cold-chain'
}

export function PlatformTabs() {
  const [activeId, setActiveId] = useState<PlatformModule['id']>(getInitialModule)

  useEffect(() => {
    const onPopState = () => setActiveId(getInitialModule())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const selectTab = (id: PlatformModule['id']) => {
    setActiveId(id)
    const url = new URL(window.location.href)
    url.searchParams.set('module', id)
    window.history.replaceState({}, '', url.toString())
  }

  const activeModule = PLATFORM_MODULES.find((m) => m.id === activeId) ?? PLATFORM_MODULES[0]

  return (
    <section id="platform" className="border-y border-slate-200/80 bg-[#F8FAFC] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#26A7A2]">
            Platform Architecture
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Built for commercial dispatch, not just dots on a map.
          </h2>
        </div>

        {/* Accessible Tab Bar */}
        <div
          role="tablist"
          aria-label="Tekwise Platform Modules"
          className="mt-10 flex flex-wrap gap-2.5 border-b border-slate-200 pb-4"
        >
          {PLATFORM_MODULES.map((mod) => {
            const Icon = TAB_ICONS[mod.id]
            const isSelected = mod.id === activeId
            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                id={`tab-${mod.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${mod.id}`}
                onClick={() => selectTab(mod.id)}
                className={`inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-semibold transition-all active:scale-[0.98] ${
                  isSelected
                    ? 'bg-[#464DA0] text-white shadow-xs'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-[#26A7A2] hover:text-slate-900'
                }`}
              >
                <Icon size={18} weight={isSelected ? 'fill' : 'duotone'} aria-hidden="true" />
                <span>{mod.tabLabel}</span>
              </button>
            )
          })}
        </div>

        {/* Tab Panel */}
        <div
          role="tabpanel"
          id={`panel-${activeModule.id}`}
          aria-labelledby={`tab-${activeModule.id}`}
          className="mt-8 grid grid-cols-1 gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10 lg:grid-cols-12"
        >
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <h3 className="text-2xl font-bold tracking-tight text-slate-900">
                {activeModule.headline}
              </h3>
              <p className="mt-3.5 text-base leading-relaxed text-slate-600">
                {activeModule.summary}
              </p>
            </div>

            <div className="mt-8 space-y-3 border-t border-slate-100 pt-6">
              {activeModule.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex flex-wrap items-baseline justify-between gap-2 text-sm"
                >
                  <span className="font-mono text-xs uppercase tracking-wider text-slate-500">
                    {spec.label}
                  </span>
                  <span className="font-semibold text-slate-900">{spec.value}</span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#464DA0] transition-colors hover:text-[#26A7A2]"
              >
                Book a Demo for {activeModule.tabLabel}
                <ArrowRight size={15} weight="bold" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:col-span-7">
            {activeModule.capabilities.map((cap, index) => (
              <div
                key={cap.title}
                className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-5 sm:p-6"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#26A7A2]/15 font-mono text-xs font-bold text-[#0F766E]">
                    0{index + 1}
                  </span>
                  <div>
                    <h4 className="text-base font-semibold text-slate-900">{cap.title}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {cap.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
