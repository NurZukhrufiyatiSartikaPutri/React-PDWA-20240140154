import { Menu } from 'lucide-react'

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <h1 className="text-2xl font-bold text-cyan-400">
          TechFlow
        </h1>

        <div className="hidden md:flex gap-8 text-slate-300">
          <a
            href="#features"
            className="hover:text-cyan-400 transition"
          >
            Features
          </a>

          <a
            href="#pricing"
            className="hover:text-cyan-400 transition"
          >
            Pricing
          </a>

          <a
            href="#testimonials"
            className="hover:text-cyan-400 transition"
          >
            Reviews
          </a>
        </div>

        <a
          href="#pricing"
          className="bg-cyan-500 hover:bg-cyan-400 transition px-5 py-2 rounded-xl font-semibold"
        >
          Get Started
        </a>

        <button className="md:hidden">
          <Menu />
        </button>
      </div>
    </nav>
  )
}

export default Navbar