import Navbar from './components/Navbar'
import Hero   from './components/Hero'
import {
  FactsStrip,
  Destinations,
  Experiences,
  Culture,
  Peaks,
  Gallery,
  PlanTrip,
  Testimonials,
  CTASection,
  Footer,
} from './components/Sections'

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <FactsStrip />
      <Destinations />
      <Experiences />
      <Culture />
      <Peaks />
      <Gallery />
      <PlanTrip />
      <Testimonials />
      <CTASection />
      <Footer />
    </>
  )
}
