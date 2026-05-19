const stats = [
  {
    number: '10K+',
    label: 'Active Users',
  },
  {
    number: '99.9%',
    label: 'Server Uptime',
  },
  {
    number: '150+',
    label: 'Global Teams',
  },
  {
    number: '24/7',
    label: 'Support',
  },
]

function Stats() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-8"
          >
            <h3 className="text-4xl font-bold text-cyan-400 mb-3">
              {item.number}
            </h3>

            <p className="text-slate-400">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Stats