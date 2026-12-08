import { ArrowUpRight } from '@phosphor-icons/react'
import { SITE_CONFIG } from '../data/content'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-800 bg-[#0F172A] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <img
              src="./images/tekwise-logo-inverse.png"
              alt="Tekwise Smart Solutions"
              className="h-12 w-auto"
              width={192}
              height={54}
            />
            <p className="mt-3 max-w-sm text-sm text-slate-400">
              {SITE_CONFIG.tagline}. Serving commercial fleets and cold-chain operators across
              Kenya and East Africa.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-medium">
            <a href="#solutions" className="transition-colors hover:text-white">
              Solutions
            </a>
            <a href="#platform" className="transition-colors hover:text-white">
              Platform
            </a>
            <a href="#industries" className="transition-colors hover:text-white">
              Industries
            </a>
            <a href="#contact" className="transition-colors hover:text-white">
              Book a Demo
            </a>
            <a
              href={SITE_CONFIG.portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#27AAE1] transition-colors hover:text-white"
            >
              Client Login
              <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {year} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <p>
            {SITE_CONFIG.domain} · {SITE_CONFIG.email} · {SITE_CONFIG.phoneDisplay}
          </p>
        </div>
      </div>
    </footer>
  )
}
