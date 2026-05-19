function Hero() {
  return (
    <section className="pt-40 pb-28 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">

        <div>
          <p className="text-cyan-400 mb-4 font-semibold">
            Modern SaaS Solution
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Build Faster.
            <span className="text-cyan-400"> Manage Smarter.</span>
          </h1>

          <p className="text-slate-400 text-lg leading-relaxed mb-8">
            TechFlow helps developers and teams manage projects,
            analytics, and workflows with modern dashboard technology.
          </p>

          <div className="flex gap-4 flex-wrap">

            <a
              href="#features"
              className="bg-cyan-500 hover:bg-cyan-400 transition px-7 py-3 rounded-2xl font-semibold"
            >
              Start Free Trial
            </a>

            <a
              href="#testimonials"
              className="border border-slate-700 hover:border-cyan-400 transition px-7 py-3 rounded-2xl"
            >
              Live Demo
            </a>

          </div>
        </div>

        <div>
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop"
              alt="dashboard"
              className="rounded-2xl"
            />
          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero