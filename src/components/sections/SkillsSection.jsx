import { Code, Database, Globe, Terminal } from 'lucide-react';
import { skillsData } from '../../data/portfolioData';
import { GlassCard } from '../ui/GlassCard';
import { SectionHeading } from '../ui/SectionHeading';

const categoryIcons = {
  languages: Terminal,
  frontend: Globe,
  'database-tools': Database,
};

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={skillsData.eyebrow}
          heading={skillsData.heading}
          description={skillsData.description}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.categories.map((category, idx) => {
            const Icon = categoryIcons[category.id] || Code;
            return (
              <GlassCard
                key={category.id}
                delay={idx * 0.08}
                className="p-6 sm:p-7 flex flex-col"
              >
                <div className="flex items-center gap-3.5 mb-6">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br ${category.accent} text-cyan-300`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{category.title}</h3>
                </div>

                <div className="space-y-3">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center justify-between gap-3 rounded-xl border border-white/8 bg-slate-950/50 px-4 py-3 hover:border-cyan-400/30 transition-colors"
                    >
                      <span className="font-semibold text-slate-100">
                        {skill.name}
                      </span>
                      <span className="text-xs font-medium text-slate-400">
                        {skill.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
