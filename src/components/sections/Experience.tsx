import { Briefcase, ChevronRight } from 'lucide-react';
import { experiences } from '@/lib/data';

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-surface-800">
      <div className="max-w-4xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-brand-400 text-sm font-semibold uppercase tracking-widest mb-3">Career</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-slate-500 mt-4 max-w-xl mx-auto">
            My professional journey and the companies where I've had the privilege to grow and contribute.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-brand-600 via-accent-500 to-transparent" />

          <div className="flex flex-col gap-10">
            {experiences.map((exp, index) => (
              <div key={exp.id} className="relative pl-16">
                {/* Timeline dot */}
                <div className="absolute left-0 w-12 h-12 rounded-full bg-surface-700 border-2 border-brand-600 flex items-center justify-center shadow-lg shadow-brand-900/50">
                  <Briefcase size={18} className="text-brand-400" />
                </div>

                {/* Card */}
                <div className="glass rounded-2xl p-6 card-hover">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-white font-bold text-xl">{exp.role}</h3>
                      <p className="text-brand-400 font-medium">{exp.company}</p>
                    </div>
                    <span className="px-3 py-1.5 rounded-xl glass text-slate-400 text-sm font-medium">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="flex flex-col gap-2 mb-5">
                    {exp.description.map((point, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-400 text-sm">
                        <ChevronRight size={16} className="text-brand-500 flex-shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-lg text-xs font-medium bg-brand-600/15 text-brand-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {index < experiences.length - 1 && (
                  <div className="mt-1" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
