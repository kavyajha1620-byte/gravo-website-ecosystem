import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { VisionMission } from './components/VisionMission'
import { Projects } from './components/Projects'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-taupe text-ink font-sans">
      <Nav />
      <main>
        <Hero />
        <About />
        <VisionMission />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
