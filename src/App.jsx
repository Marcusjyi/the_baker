import HeroSection from './components/HeroSection'
import KirbySection from './components/KirbySection'
import TargetSection from './components/TargetSection'
import ProcessSection from './components/ProcessSection'
import InfoGridSection from './components/InfoGridSection'
import ClosingQuote from './components/ClosingQuote'
import StickyFooter from './components/StickyFooter'

export default function App() {
  return (
    <div className="min-h-screen bg-white pb-20">
      <HeroSection />
      <KirbySection />
      <TargetSection />
      <ProcessSection />
      <InfoGridSection />
      <ClosingQuote />
      <StickyFooter />
    </div>
  )
}
