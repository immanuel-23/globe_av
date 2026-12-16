import JsonLd from './components/JsonLd'
import Navbar from './components/Navbar'
import MobileActionBar from './components/MobileActionBar'
import PageMotion from './components/PageMotion'
import Footer from './components/Footer'
import HeroSection from './sections/HeroSection'
import AboutSection from './sections/AboutSection'
import ProcessSection from './sections/ProcessSection'
import ServicesSection from './sections/ServicesSection'
import SolutionsSection from './sections/SolutionsSection'
import RoomsSection from './sections/RoomsSection'
import IndustriesSection from './sections/IndustriesSection'
import WhyGlobeSection from './sections/WhyGlobeSection'
import ClientsSection from './sections/ClientsSection'
import SupportSection from './sections/SupportSection'
import ContactSection from './sections/ContactSection'

export default function App() {
  return (
    <>
      <JsonLd />
      <PageMotion />
      <Navbar />
      <main className="main-scroll pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0">
        <HeroSection />
        <AboutSection />
        <ProcessSection />
        <ServicesSection />
        <SolutionsSection />
        <RoomsSection />
        <IndustriesSection />
        <WhyGlobeSection />
        <ClientsSection />
        <SupportSection />
        <ContactSection />
      </main>
      <Footer />
      <MobileActionBar />
    </>
  )
}