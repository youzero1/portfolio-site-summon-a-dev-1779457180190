import { ArrowDown, Github, Linkedin, Download } from 'lucide-react';

export default function Hero() {
  const scrollToNext = () => {
    const el = document.getElementById('about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute rounded-full blur-3xl opacity-20"
          style={{
            width: '600px',
            height: '600px',
            background: 'radial-gradient(circle, #6366f1, transparent)',
            top: '-100px',
            right: '-100px',
          }}
        />
        <div
          className="absolute rounded-full blur-3xl opacity-10"
          style={{
            width: '400px',
            height: '400px',
            background: 'radial-gradient(circle, #8b5cf6, transparent)',
            bottom: '10%',
            left: '-50px',
          }}
        />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            'linear-gradient(rgba(99,102,241,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.3) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 text-sm text-brand-400 animate-fade-in-up">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Available for new opportunities
        </div>

        {/* Name */}
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight animate-fade-in-up delay-100">
          Hi, I'm{' '}
          <span className="gradient-text">Alex Chen</span>
        </h1>

        {/* Title */}
        <p className="text-xl md:text-2xl text-slate-400 mb-4 animate-fade-in-up delay-200">
          Full-Stack Engineer &amp; UI/UX Enthusiast
        </p>

        {/* Description */}
        <p className="max-w-2xl mx-auto text-slate-500 text-lg leading-relaxed mb-10 animate-fade-in-up delay-300">
          I craft exceptional digital experiences with a focus on performance, accessibility, and
          beautiful design. Turning complex problems into elegant solutions.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16 animate-fade-in-up delay-400">
          <button
            onClick={() => {
              const el = document.getElementById('projects');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-8 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold transition-all duration-200 shadow-lg shadow-brand-900/50 hover:shadow-brand-600/30 hover:-translate-y-0.5"
          >
            View My Work
          </button>
          <a
            href="#"
            className="px-8 py-3.5 rounded-xl glass hover:bg-white/5 text-slate-300 font-semibold transition-all duration-200 flex items-center gap-2 hover:-translate-y-0.5"
          >
            <Download size={18} />
            Download CV
          </a>
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-4 mb-16 animate-fade-in-up delay-500">
          {[
            { icon: Github, href: '#', label: 'GitHub' },
            { icon: Linkedin, href: '#', label: 'LinkedIn' },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="w-12 h-12 rounded-xl glass flex items-center justify-center text-slate-400 hover:text-brand-400 hover:bg-brand-500/10 transition-all duration-200 hover:-translate-y-0.5"
            >
              <Icon size={20} />
            </a>
          ))}
        </div>

        {/* Scroll indicator */}
        <button
          onClick={scrollToNext}
          className="flex flex-col items-center gap-2 text-slate-600 hover:text-brand-400 transition-colors duration-200 mx-auto animate-float"
        >
          <span className="text-xs uppercase tracking-widest">Scroll Down</span>
          <ArrowDown size={16} />
        </button>
      </div>
    </section>
  );
}
