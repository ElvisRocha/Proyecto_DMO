import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Concept from './components/Concept'
import Models from './components/Models'
import Features from './components/Features'
import Gallery from './components/Gallery'
import Specs from './components/Specs'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <main className="bg-[#0c0b09] text-[#f0ede8]">
      <Navbar />
      <Hero />
      <Marquee />
      <Concept />
      <Models />
      <Features />
      <Gallery />
      <Specs />
      <Contact />
      <Footer />
    </main>
  )
}
