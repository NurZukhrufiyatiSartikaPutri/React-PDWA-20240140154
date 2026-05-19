import {
  ShieldCheck,
  BarChart3,
  Cpu,
  Cloud,
  Zap,
  LayoutDashboard,
} from 'lucide-react'

const features = [
  {
    icon: <LayoutDashboard size={32} />,
    title: 'Modern Dashboard',
    desc: 'Interactive analytics dashboard with real-time insights.',
  },
  {
    icon: <BarChart3 size={32} />,
    title: 'Advanced Analytics',
    desc: 'Track business performance using visual reports.',
  },
  {
    icon: <ShieldCheck size={32} />,
    title: 'Secure Platform',
    desc: 'Enterprise-grade security and encrypted data systems.',
  },
  {
    icon: <Cpu size={32} />,
    title: 'AI Integration',
    desc: 'AI-powered automation to improve productivity.',
  },
  {
    icon: <Cloud size={32} />,
    title: 'Cloud Sync',
    desc: 'Access your projects from anywhere instantly.',
  },
  {
    icon: <Zap size={32} />,
    title: 'Fast Performance',
    desc: 'Optimized frontend architecture using React and Vite.',
  },
]

function Features() {
  return (
    <section id="features" className="py-28 px-6 bg-slate-900/40">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Powerful Features
          </h2>

          <p className="text-slate-400 max-w-2xl mx-auto">
            Everything you need to create modern digital workflows.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-cyan-400 transition duration-300"
            >
              <div className="text-cyan-400 mb-5">
                {item.icon}
              </div>

              <h3 className="text-2xl font-semibold mb-3">
                {item.title}
              </h3>

              <p className="text-slate-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features