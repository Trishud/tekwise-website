import { DEPLOYMENT_STEPS } from '../data/content'

export function DeploymentSteps() {
  return (
    <section id="deployment" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            From self-onboarding or fitment to live commercial tracking.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Choose guided fleet self-onboarding for rapid rollouts or full technician-assisted
            sensor fitment, calibration, and team training so your operations never stall.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-8 border-t border-slate-200 pt-10 md:grid-cols-3">
          {DEPLOYMENT_STEPS.map((item) => (
            <li key={item.step} className="flex flex-col">
              <span className="font-mono text-3xl font-bold tracking-tight text-[#27AAE1]">
                {item.step}
              </span>
              <h3 className="mt-4 text-lg font-bold text-slate-900">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
