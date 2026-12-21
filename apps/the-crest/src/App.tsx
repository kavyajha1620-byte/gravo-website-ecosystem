import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Introduction } from './components/Introduction'
import { Overview } from './components/Overview'
import { Residences } from './components/Residences'
import { FloorPlans } from './components/FloorPlans'
import { Amenities } from './components/Amenities'
import { Architecture } from './components/Architecture'
import { Interiors } from './components/Interiors'
import { Gallery } from './components/Gallery'
import { Location } from './components/Location'
import { Construction } from './components/Construction'
import { Pricing } from './components/Pricing'
import { BookVisit } from './components/BookVisit'
import { FAQ } from './components/FAQ'
import { Rera } from './components/Rera'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-taupe text-ink font-sans">
      <Nav />
      <main>
        <Hero />
        <Introduction />
        <Overview />
        <Residences />
        <FloorPlans />
        <Amenities />
        <Architecture />
        <Interiors />
        <Gallery />
        <Location />
        <Construction />
        <Pricing />
        <BookVisit />
        <FAQ />
        <Rera />
      </main>
      <Footer />
    </div>
  )
}
