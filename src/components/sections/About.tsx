import { Code2, Coffee, Globe, Zap } from 'lucide-react';

const stats = [
  { value: '6+', label: 'Years Experience' },
  { value: '80+', label: 'Projects Delivered' },
  { value: '40+', label: 'Happy Clients' },
  { value: '15+', label: 'Open Source Contributions' },
];

const highlights = [
  {
    icon: Code2,
    title: 'Clean Code',
    desc: 'I write maintainable, well-documented code following industry best practices.',
  },
  {
    icon: Zap,
    title: 'Performance First',
    desc: 'Every project is optimized for speed, scalability, and user experience.',
  },
  {
    icon: Globe,
    title: 'Full Stack',
    desc: 'Comfortable across the entire stack — from DB design to pixel-perfect UI.',
  },
  {
    icon: Coffee,
    title: 'Collaborative',
    desc: 'I thrive in team environments and love mentoring fellow developers.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-brand-400 text-sm font-semibold uppercase tracking-widest mb-3">About Me</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Passion meets <span className="gradient-text">craft</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: Avatar + Stats */}
          <div className="flex flex-col items-center gap-8">
            {/* Avatar */}
            <div className="relative">
              <div className="w-64 h-64 rounded-3xl bg-gradient-to-br from-brand-600 to-accent-500 p-1 animate-pulse-glow">
                <div className="w-full h-full rounded-3xl bg-surface-700 flex items-center justify-center">
                  <span className="text-8xl select-none">👨‍💻</span>
                </div>
              </div>
              <div className="absolute -bottom-3 -right-3 px-4 py-2 rounded-xl glass text-sm font-medium text-brand-400">
                6+ years of experience
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 w-full">
              {stats.map((stat) => (
                <div key={stat.label} className="glass rounded-2xl p-4 text-center card-hover">
                  <p className="text-3xl font-extrabold gradient-text">{stat.value}</p>
                  <p className="text-slate-500 text-sm mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Text + Highlights */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Hey there! 👋</h3>
            <p className="text-slate-400 leading-relaxed mb-4">
              I'm Alex, a full-stack engineer based in San Francisco with a deep passion for building
              products that make a real difference. With over 6 years of experience, I've worked
              across startups, agencies, and enterprise teams.
            </p>
            <p className="text-slate-400 leading-relaxed mb-8">
              When I'm not coding, you'll find me contributing to open source, writing technical
              articles, or exploring the latest developments in AI and developer tooling. I believe
              great software is a fusion of thoughtful engineering and intentional design.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="glass rounded-2xl p-4 card-hover">
                  <div className="w-10 h-10 rounded-xl bg-brand-600/20 flex items-center justify-center mb-3">
                    <Icon size={20} className="text-brand-400" />
                  </div>
                  <h4 className="font-semibold text-white text-sm mb-1">{title}</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
