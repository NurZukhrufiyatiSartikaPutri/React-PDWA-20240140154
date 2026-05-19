function DashboardPreview() {
  return (
    <section className="py-28 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold mb-4">
            Dashboard Preview
          </h2>

          <p className="text-slate-400">
            Clean UI built with modern frontend architecture.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop"
            alt="preview"
            className="rounded-2xl w-full"
          />
        </div>
      </div>
    </section>
  )
}

export default DashboardPreview