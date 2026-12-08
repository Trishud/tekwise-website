import { Snowflake, FirstAidKit, Truck, Storefront, Buildings, ShieldCheck } from '@phosphor-icons/react'
import { INDUSTRIES } from '../data/content'

const INDUSTRY_ICONS = [Snowflake, FirstAidKit, Truck, Storefront, Buildings, ShieldCheck]

export function IndustriesSection() {
  return (
    <section id="industries" className="border-t border-slate-200/80 bg-[#F8FAFC] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Engineered for high-accountability East African fleets.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Whether you transport chilled milk, temperature-sensitive medicine, or long-haul
            commercial freight, Tekwise adapts to your exact operational workflow.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((industry, idx) => {
            const Icon = INDUSTRY_ICONS[idx % INDUSTRY_ICONS.length]
            return (
              <div
                key={industry.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 sm:p-8"
              >
                <div>
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#26A7A2]/10 text-[#26A7A2]">
                      <Icon size={24} weight="duotone" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">{industry.name}</h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {industry.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-5">
                  {industry.highlights.map((hl) => (
                    <span
                      key={hl}
                      className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                    >
                      {hl}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
