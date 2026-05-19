import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Stats from './components/Stats'
import DashboardPreview from './components/DashboardPreview'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

function App() {
  return (
    <div className="bg-slate-950 min-h-screen text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <Features />
      <Stats />
      <DashboardPreview />
      <Pricing />
      <Testimonials />
      <Footer />
    </div>
  )
}

export default App