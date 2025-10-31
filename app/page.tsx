import Link from 'next/link'

const pillars = [
  {
    name: 'Community',
    icon: '🤝',
    color: 'from-blue-500 to-cyan-500',
    description: 'Building strong, connected neighborhoods',
    initiatives: ['Tech meetups', 'Mentorship programs', 'Open source collaboration']
  },
  {
    name: 'Education',
    icon: '📚',
    color: 'from-purple-500 to-pink-500',
    description: 'Lifelong learning for all',
    initiatives: ['Free coding courses', 'Workshop series', 'Learning resources']
  },
  {
    name: 'Mental Health',
    icon: '🧠',
    color: 'from-green-500 to-emerald-500',
    description: 'Supporting wellbeing and resilience',
    initiatives: ['Mood tracking tools', 'Mindfulness apps', 'Support networks']
  },
  {
    name: 'Entrepreneurship',
    icon: '🚀',
    color: 'from-orange-500 to-red-500',
    description: 'Empowering creators and builders',
    initiatives: ['Startup resources', 'Funding guides', 'Business mentorship']
  },
  {
    name: 'Sustainability',
    icon: '🌱',
    color: 'from-teal-500 to-green-500',
    description: 'Environmental responsibility',
    initiatives: ['Green tech', 'Carbon tracking', 'Sustainable practices']
  },
  {
    name: 'Creativity',
    icon: '🎨',
    color: 'from-pink-500 to-rose-500',
    description: 'Fostering innovation and expression',
    initiatives: ['Design tools', 'Art platforms', 'Creative workshops']
  },
]

const projects = [
  {
    name: 'Swift Learning Path',
    impact: 'Education',
    description: '10 projects teaching modern iOS development',
    metrics: '24 repos • 3 teachable projects'
  },
  {
    name: 'Security Awareness Course',
    impact: 'Community Safety',
    description: '20+ chapters on AI security and deepfakes',
    metrics: '15+ peer-reviewed sources'
  },
  {
    name: 'Mood Tracker',
    impact: 'Mental Health',
    description: 'Daily mood tracking with beautiful charts',
    metrics: 'Swift Charts • SwiftData'
  },
  {
    name: 'DevRel Hub',
    impact: 'Education',
    description: 'AI-powered learning resources',
    metrics: 'GPT-4 assistant • 24 packages'
  },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <nav className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-detroit-blue">
            🏭 Detroit Impact Hub
          </h1>
          <div className="space-x-4">
            <Link href="/explore" className="text-gray-600 hover:text-detroit-blue transition">Explore</Link>
            <Link href="/contribute" className="text-gray-600 hover:text-detroit-blue transition">Contribute</Link>
            <Link href="/about" className="text-gray-600 hover:text-detroit-blue transition">About</Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-20">
          <h2 className="text-6xl font-bold mb-6 bg-gradient-to-r from-detroit-blue via-purple-600 to-detroit-gold bg-clip-text text-transparent">
            Building Better Communities
          </h2>
          <p className="text-2xl text-gray-600 max-w-4xl mx-auto mb-8">
            A self-evolving knowledge system driven by love for humanity, strong communities, and Detroit innovation
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/explore" className="bg-detroit-blue text-white px-8 py-4 rounded-xl font-semibold hover:opacity-90 transition">
              Explore Impact Areas
            </Link>
            <Link href="/contribute" className="border-2 border-detroit-blue text-detroit-blue px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transition">
              Contribute
            </Link>
          </div>
        </div>

        <div className="mb-20">
          <h3 className="text-4xl font-bold mb-4 text-center">🎯 Our Pillars</h3>
          <p className="text-center text-gray-600 mb-12 text-lg">
            Six interconnected areas driving positive change
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pillars.map((pillar) => (
              <div
                key={pillar.name}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition"
              >
                <div className={`text-6xl mb-4 bg-gradient-to-r ${pillar.color} bg-clip-text text-transparent`}>
                  {pillar.icon}
                </div>
                <h4 className="text-2xl font-bold mb-3">{pillar.name}</h4>
                <p className="text-gray-600 mb-4">{pillar.description}</p>
                <div className="space-y-2">
                  {pillar.initiatives.map((initiative, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-gray-500">
                      <span className="text-detroit-gold">•</span>
                      {initiative}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-20">
          <h3 className="text-4xl font-bold mb-4 text-center">🚀 Active Projects</h3>
          <p className="text-center text-gray-600 mb-12 text-lg">
            Real initiatives making real impact
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <div
                key={project.name}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition"
              >
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-2xl font-bold">{project.name}</h4>
                  <span className="px-3 py-1 bg-detroit-green/10 text-detroit-green rounded-full text-sm font-semibold">
                    {project.impact}
                  </span>
                </div>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <p className="text-sm text-gray-500">{project.metrics}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-detroit-blue to-purple-600 rounded-3xl p-12 text-white text-center">
          <h3 className="text-4xl font-bold mb-4">💡 Self-Evolving System</h3>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            This hub grows autonomously through AI-powered content generation, community contributions, and continuous learning
          </p>
          <div className="grid md:grid-cols-3 gap-6 text-left">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="text-3xl mb-3">🤖</div>
              <h4 className="font-bold mb-2">AI-Powered</h4>
              <p className="text-sm opacity-90">Generates new resources daily</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="text-3xl mb-3">🌱</div>
              <h4 className="font-bold mb-2">Community-Driven</h4>
              <p className="text-sm opacity-90">Everyone can contribute</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="text-3xl mb-3">📈</div>
              <h4 className="font-bold mb-2">Impact-Focused</h4>
              <p className="text-sm opacity-90">Measurable positive change</p>
            </div>
          </div>
        </div>
      </div>

      <footer className="border-t bg-white mt-20">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4">Community</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>Tech Meetups</li>
                <li>Mentorship</li>
                <li>Open Source</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Education</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>Learning Path</li>
                <li>Workshops</li>
                <li>Resources</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Impact</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>Mental Health</li>
                <li>Sustainability</li>
                <li>Entrepreneurship</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Connect</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>GitHub</li>
                <li>Discord</li>
                <li>Newsletter</li>
              </ul>
            </div>
          </div>
          <div className="text-center text-gray-600 pt-8 border-t">
            <p className="mb-2">Built with ❤️ for Detroit and humanity</p>
            <p className="text-sm">Self-evolving • Community-driven • Impact-focused</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
