import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { SolutionsBento } from './components/SolutionsBento'
import { PlatformTabs } from './components/PlatformTabs'
import { DeploymentSteps } from './components/DeploymentSteps'
import { IndustriesSection } from './components/IndustriesSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Navbar />
      <main>
        <Hero />
        <SolutionsBento />
        <PlatformTabs />
        <DeploymentSteps />
        <IndustriesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
