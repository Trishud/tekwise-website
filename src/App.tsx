import { useEffect, useState } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { SolutionsBento } from './components/SolutionsBento'
import { PlatformTabs } from './components/PlatformTabs'
import { DeploymentSteps } from './components/DeploymentSteps'
import { IndustriesSection } from './components/IndustriesSection'
import { FaqSection } from './components/FaqSection'
import { ContactSection } from './components/ContactSection'
import { AboutPage } from './components/AboutPage'
import { PrivacyPage } from './components/PrivacyPage'
import { TermsPage } from './components/TermsPage'
import { Footer } from './components/Footer'

export type PageView = 'home' | 'about' | 'privacy' | 'terms'

function getPageFromUrl(): PageView {
  if (typeof window === 'undefined') return 'home'
  const param = new URLSearchParams(window.location.search).get('page')
  if (param === 'about' || param === 'privacy' || param === 'terms') {
    return param
  }
  return 'home'
}

const PAGE_TITLES: Record<PageView, string> = {
  home: 'Tekwise Smart Solutions | Fleet Management & Cold Chain Solutions Kenya',
  about: 'About Us | Tekwise Smart Solutions',
  privacy: 'Privacy Policy | Tekwise Smart Solutions',
  terms: 'Terms of Service | Tekwise Smart Solutions',
}

export default function App() {
  const [page, setPage] = useState<PageView>(getPageFromUrl)

  useEffect(() => {
    document.title = PAGE_TITLES[page]
  }, [page])

  useEffect(() => {
    const onPopState = () => setPage(getPageFromUrl())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigateToPage = (target: PageView, sectionHash?: string) => {
    const url = new URL(window.location.href)
    if (target === 'home') {
      url.searchParams.delete('page')
    } else {
      url.searchParams.set('page', target)
      url.searchParams.delete('module')
    }
    url.hash = target === 'home' && sectionHash ? sectionHash : ''
    window.history.pushState({}, '', url.toString())
    setPage(target)

    if (target === 'home' && sectionHash) {
      requestAnimationFrame(() => {
        const el = document.querySelector(sectionHash)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' })
        }
      })
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }

  const handleNavigateHome = (sectionHash?: string) => navigateToPage('home', sectionHash)

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Navbar currentPage={page} onNavigate={navigateToPage} />
      <main className="flex-1">
        {page === 'home' && (
          <>
            <Hero />
            <SolutionsBento />
            <PlatformTabs />
            <DeploymentSteps />
            <IndustriesSection />
            <FaqSection />
            <ContactSection />
          </>
        )}
        {page === 'about' && <AboutPage onNavigateHome={handleNavigateHome} />}
        {page === 'privacy' && <PrivacyPage onNavigateHome={handleNavigateHome} />}
        {page === 'terms' && <TermsPage onNavigateHome={handleNavigateHome} />}
      </main>
      <Footer onNavigate={navigateToPage} />
    </div>
  )
}
