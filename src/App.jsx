import Navbar from './components/Navbar'
import MobileActionBar from './components/MobileActionBar'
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
      <Navbar />
      <main>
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