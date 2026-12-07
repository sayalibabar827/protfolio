import { ArrowUpRight, CheckCircle2, Code2, ExternalLink, Layers } from 'lucide-react';
import { GlassCard } from './GlassCard';

export function ProjectCard({ project, onOpenDetails, index = 0 }) {
  const isFeatured = project.featured;

  return (
    <GlassCard
      delay={index * 0.08}
      className={`flex flex-col justify-between p-6 sm:p-8 overflow-hidden group ${
        isFeatured
          ? 'lg:col-span-2 bg-gradient-to-br from-slate-900/80 via-slate-900/65 to-indigo-950/50 border-purple-500/25'
          : ''
      }`}
    >
      {/* Subtle decorative glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full blur-3xl transition-opacity duration-500 opacity-30 group-hover:opacity-60 ${
          isFeatured ? 'bg-purple-500/30' : 'bg-cyan-500/20'
        }`}
      />

      <div className="relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium border ${
              isFeatured
                ? 'border-purple-400/30 bg-purple-500/15 text-purple-200'
                : project.isTemplate
                  ? 'border-slate-700 bg-slate-800/70 text-slate-300'
                  : 'border-cyan-400/25 bg-cyan-500/10 text-cyan-300'
            }`}
          >
            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
            {project.category}
          </span>

          {isFeatured && (
            <span className="rounded-full bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-cyan-500/20 border border-cyan-400/30 px-3 py-1 text-xs font-semibold text-cyan-200">
              Featured Project
            </span>
          )}
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-200 transition-colors">
          {project.title}
        </h3>

        <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
          {project.summary}
        </p>

        {/* Key features list */}
        <ul className="mt-5 space-y-2.5">
          {project.features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300">
              <CheckCircle2
                className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {/* Tech stack badges */}
        <div className="mt-6 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Action footer: only real links + interactive modal trigger */}
      <div className="relative z-10 mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => onOpenDetails(project)}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/40 hover:brightness-110 transition-all cursor-pointer"
        >
          <span>Architecture &amp; Details</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </button>

        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-white transition-colors"
          >
            <Code2 className="w-4 h-4" aria-hidden="true" />
            <span>GitHub Repo</span>
          </a>
        )}

        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-4 py-2.5 text-sm font-medium text-cyan-200 hover:bg-cyan-500/20 transition-colors"
          >
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
            <span>Live Demo</span>
          </a>
        )}
      </div>
    </GlassCard>
  );
}
