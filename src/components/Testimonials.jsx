const testimonials = [
  {
    name: 'Michael Anderson',
    role: 'Frontend Developer',
    review:
      'TechFlow improved our workflow and project management significantly.',
  },
  {
    name: 'Sarah Johnson',
    role: 'UI/UX Designer',
    review:
      'Beautiful interface and excellent performance on all devices.',
  },
  {
    name: 'David Wilson',
    role: 'Startup Founder',
    review:
      'Professional dashboard solution with modern architecture.',
  },
]

function Testimonials() {
  return (
    <section id="testimonials" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            What Clients Say
          </h2>

          <p className="text-slate-400">
            Trusted by developers and companies worldwide.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-8"
            >
              <p className="text-slate-300 leading-relaxed mb-6">
                “{item.review}”
              </p>

              <h4 className="font-bold text-lg">
                {item.name}
              </h4>

              <p className="text-cyan-400 text-sm mt-1">
                {item.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials