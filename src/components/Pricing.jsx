const plans = [
  {
    name: 'Starter',
    price: '$19',
    features: ['5 Projects', 'Basic Analytics', 'Email Support'],
  },
  {
    name: 'Professional',
    price: '$49',
    features: [
      'Unlimited Projects',
      'Advanced Analytics',
      'Priority Support',
    ],
  },
  {
    name: 'Enterprise',
    price: '$99',
    features: [
      'AI Integration',
      'Cloud Infrastructure',
      '24/7 Support',
    ],
  },
]

function Pricing() {
  return (
    <section
      id="pricing"
      className="py-28 px-6 bg-slate-900/40"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Pricing Plans
          </h2>

          <p className="text-slate-400">
            Flexible pricing for startups and enterprise teams.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {plans.map((plan, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-cyan-400 transition"
            >

              <h3 className="text-2xl font-bold mb-4">
                {plan.name}
              </h3>

              <p className="text-5xl font-bold text-cyan-400 mb-6">
                {plan.price}
              </p>

              <div className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <p
                    key={i}
                    className="text-slate-300"
                  >
                    • {feature}
                  </p>
                ))}
              </div>

              <button
                onClick={() =>
                  alert(`You selected ${plan.name} plan`)
                }
                className="w-full bg-cyan-500 hover:bg-cyan-400 transition py-3 rounded-2xl font-semibold"
              >
                Choose Plan
              </button>

            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Pricing