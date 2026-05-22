import { useState } from 'react';
import { ExternalLink, Github, Star } from 'lucide-react';
import clsx from 'clsx';
import { projects } from '@/lib/data';
import type { Project } from '@/types';

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="glass rounded-2xl overflow-hidden card-hover flex flex-col group">
      {/* Card Header */}
      <div
        className="h-48 flex items-center justify-center relative"
        style={{ background: `linear-gradient(135deg, ${project.color}22, ${project.color}11)` }}
      >
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: `linear-gradient(135deg, ${project.color}33, transparent)` }}
        />
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-lg"
          style={{ background: `${project.color}22`, border: `1px solid ${project.color}44` }}
        >
          {project.id === 1 ? '🤖' :
           project.id === 2 ? '🛒' :
           project.id === 3 ? '✏️' :
           project.id === 4 ? '📊' :
           project.id === 5 ? '₿' : '⚙️'}
        </div>
        {project.featured && (
          <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium" style={{ background: `${project.color}33`, color: project.color }}>
            <Star size={10} fill="currentColor" />
            Featured
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-white font-bold text-lg mb-2">{project.title}</h3>
        <p className="text-slate-500 text-sm leading-relaxed flex-1 mb-4">{project.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-lg text-xs font-medium"
              style={{ background: `${project.color}18`, color: project.color }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-3">
          <a
            href={project.liveUrl}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-white transition-all duration-200 hover:opacity-90"
            style={{ background: project.color }}
          >
            <ExternalLink size={15} />
            Live Demo
          </a>
          <a
            href={project.githubUrl}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium glass text-slate-400 hover:text-white transition-all duration-200"
          >
            <Github size={15} />
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const displayed = showAll ? projects : projects.filter((p) => p.featured);

  return (
    <section id="projects" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-brand-400 text-sm font-semibold uppercase tracking-widest mb-3">Work</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-slate-500 mt-4 max-w-xl mx-auto">
            A selection of projects that showcase my skills and the kind of work I love building.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {displayed.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Toggle button */}
        <div className="text-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className={clsx(
              'px-8 py-3 rounded-xl text-sm font-semibold transition-all duration-200',
              showAll
                ? 'glass text-slate-400 hover:text-white'
                : 'bg-brand-600 hover:bg-brand-500 text-white shadow-lg shadow-brand-900/50'
            )}
          >
            {showAll ? 'Show Less' : `View All ${projects.length} Projects`}
          </button>
        </div>
      </div>
    </section>
  );
}
