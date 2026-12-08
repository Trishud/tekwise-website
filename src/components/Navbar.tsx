import { useState, type MouseEvent } from 'react'
import { List, X, ArrowUpRight } from '@phosphor-icons/react'
import { SITE_CONFIG } from '../data/content'
import type { PageView } from '../App'

interface NavbarProps {
  currentPage: PageView
  onNavigate: (page: PageView, sectionHash?: string) => void
}

const SECTION_LINKS = [
  { label: 'Solutions', hash: '#solutions' },
  { label: 'Platform', hash: '#platform' },
  { label: 'Industries', hash: '#industries' },
  { label: 'FAQ', hash: '#faq' },
] as const

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleSectionClick = (e: MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault()
    setMenuOpen(false)
    onNavigate('home', hash)
  }

  const handlePageClick = (e: MouseEvent<HTMLAnchorElement>, target: PageView) => {
    e.preventDefault()
    setMenuOpen(false)
    onNavigate(target)
  }

  return (
    <header className="sticky top-0 z-50 h-[72px] border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="./"
          onClick={(e) => handlePageClick(e, 'home')}
          className="flex shrink-0 items-center focus-visible:rounded-md"
          aria-label="Tekwise Smart Solutions Home"
        >
          <img
            src="./images/tekwise-logo-primary.png"
            alt="Tekwise Smart Solutions"
            className="h-9 w-auto sm:h-10"
            width={160}
            height={45}
          />
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {SECTION_LINKS.map((link) => (
            <a
              key={link.hash}
              href={link.hash}
              onClick={(e) => handleSectionClick(e, link.hash)}
              className="whitespace-nowrap text-sm font-medium text-slate-600 transition-colors hover:text-[#464DA0]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="?page=about"
            onClick={(e) => handlePageClick(e, 'about')}
            aria-current={currentPage === 'about' ? 'page' : undefined}
            className={`whitespace-nowrap text-sm font-medium transition-colors ${
              currentPage === 'about'
                ? 'font-semibold text-[#464DA0]'
                : 'text-slate-600 hover:text-[#464DA0]'
            }`}
          >
            About Us
          </a>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={SITE_CONFIG.portalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:border-[#464DA0] hover:text-[#464DA0] active:scale-[0.98]"
          >
            Client Login
            <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
          </a>
          <a
            href="#contact"
            onClick={(e) => handleSectionClick(e, '#contact')}
            className="inline-flex items-center whitespace-nowrap rounded-lg bg-[#464DA0] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#383e85] active:scale-[0.98]"
          >
            Book a Demo
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 transition-colors hover:bg-slate-100 lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <X size={22} weight="bold" /> : <List size={22} weight="bold" />}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav"
          className="border-b border-slate-200 bg-white px-4 pb-6 pt-3 shadow-lg lg:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {SECTION_LINKS.map((link) => (
              <a
                key={link.hash}
                href={link.hash}
                onClick={(e) => handleSectionClick(e, link.hash)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-[#464DA0]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="?page=about"
              onClick={(e) => handlePageClick(e, 'about')}
              className="rounded-lg px-3 py-2.5 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-[#464DA0]"
            >
              About Us
            </a>
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
            <a
              href={SITE_CONFIG.portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800"
            >
              Client Login
              <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              onClick={(e) => handleSectionClick(e, '#contact')}
              className="inline-flex items-center justify-center rounded-lg bg-[#464DA0] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Book a Demo
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
