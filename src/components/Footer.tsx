import type { MouseEvent } from 'react'
import { ArrowUpRight } from '@phosphor-icons/react'
import { SITE_CONFIG } from '../data/content'
import type { PageView } from '../App'

interface FooterProps {
  onNavigate: (page: PageView, sectionHash?: string) => void
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear()

  const goSection = (e: MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault()
    onNavigate('home', hash)
  }

  const goPage = (e: MouseEvent<HTMLAnchorElement>, page: PageView) => {
    e.preventDefault()
    onNavigate(page)
  }

  return (
    <footer className="border-t border-slate-800 bg-[#0F172A] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <a
              href="./"
              onClick={(e) => goPage(e, 'home')}
              className="inline-block focus-visible:rounded-md"
              aria-label="Tekwise Smart Solutions Home"
            >
              <img
                src="./images/tekwise-logo-inverse.png"
                alt="Tekwise Smart Solutions"
                className="h-12 w-auto"
                width={192}
                height={54}
              />
            </a>
            <p className="mt-3 max-w-sm text-sm text-slate-400">
              {SITE_CONFIG.tagline}. Serving commercial fleets and cold-chain operators across
              Kenya and East Africa.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium">
            <a href="#solutions" onClick={(e) => goSection(e, '#solutions')} className="transition-colors hover:text-white">
              Solutions
            </a>
            <a href="#platform" onClick={(e) => goSection(e, '#platform')} className="transition-colors hover:text-white">
              Platform
            </a>
            <a href="#industries" onClick={(e) => goSection(e, '#industries')} className="transition-colors hover:text-white">
              Industries
            </a>
            <a href="?page=about" onClick={(e) => goPage(e, 'about')} className="transition-colors hover:text-white">
              About Us
            </a>
            <a href="#contact" onClick={(e) => goSection(e, '#contact')} className="transition-colors hover:text-white">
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

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-400 md:flex-row md:items-center">
          <p>
            © {year} {SITE_CONFIG.brandName}. All rights reserved. · {SITE_CONFIG.email} ·{' '}
            {SITE_CONFIG.phoneDisplay}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="?page=privacy" onClick={(e) => goPage(e, 'privacy')} className="transition-colors hover:text-white">
              Privacy Policy
            </a>
            <a href="?page=terms" onClick={(e) => goPage(e, 'terms')} className="transition-colors hover:text-white">
              Terms of Service
            </a>
            <a href="./llms.txt" className="font-mono transition-colors hover:text-white">
              llms.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
