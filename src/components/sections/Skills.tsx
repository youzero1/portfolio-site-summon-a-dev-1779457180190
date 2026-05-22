import { useState } from 'react';
import clsx from 'clsx';
import { skills } from '@/lib/data';
import type { Skill } from '@/types';

type Category = 'all' | 'frontend' | 'backend' | 'tools';

const categories: { value: Category; label: string }[] = [
  { value: 'all', label: 'All Skills' },
  { value: 'frontend', label: 'Frontend' },
  { value: 'backend', label: 'Backend' },
  { value: 'tools', label: 'Tools & DevOps' },
];

const categoryColors: Record<string, string> = {
  frontend: 'bg-brand-600/20 text-brand-400',
  backend: 'bg-purple-500/20 text-purple-400',
  tools: 'bg-cyan-500/20 text-cyan-400',
};

function SkillBar({ skill }: { skill: Skill }) {
  return (
    <div className="glass rounded-2xl p-4 card-hover">
      <div className="flex items-center justify-between mb-3">
        <span className="text-white font-medium text-sm">{skill.name}</span>
        <span className={clsx('text-xs px-2 py-0.5 rounded-full font-medium', categoryColors[skill.category])}>
          {skill.level}%
        </span>
      </div>
      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{
            width: `${skill.level}%`,
            background: 'linear-gradient(90deg, #6366f1, #a78bfa)',
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');

  const filtered = activeCategory === 'all'
    ? skills
    : skills.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="py-24 bg-surface-800">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-brand-400 text-sm font-semibold uppercase tracking-widest mb-3">Skills</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            My <span className="gradient-text">Tech Stack</span>
          </h2>
          <p className="text-slate-500 mt-4 max-w-xl mx-auto">
            A curated set of tools and technologies I use to build modern, scalable applications.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={clsx(
                'px-5 py-2 rounded-xl text-sm font-medium transition-all duration-200',
                activeCategory === cat.value
                  ? 'bg-brand-600 text-white shadow-lg shadow-brand-900/50'
                  : 'glass text-slate-400 hover:text-slate-200 hover:bg-white/5'
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((skill) => (
            <SkillBar key={skill.name} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
}
