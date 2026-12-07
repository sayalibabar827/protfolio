import { BookMarked, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { educationData } from '../../data/portfolioData';
import { GlassCard } from '../ui/GlassCard';
import { SectionHeading } from '../ui/SectionHeading';

export function EducationSection() {
  return (
    <section id="education" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={educationData.eyebrow}
          heading={educationData.heading}
          description={educationData.description}
        />

        <div className="space-y-6">
          {educationData.items.map((edu, idx) => (
            <GlassCard key={edu.id} delay={idx * 0.08} className="p-6 sm:p-8">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-purple-400/30 bg-gradient-to-br from-purple-500/20 via-blue-500/20 to-cyan-500/20 text-cyan-300">
                    <GraduationCap className="w-6 h-6" aria-hidden="true" />
                  </div>

                  <div>
                    <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-0.5 text-xs font-semibold text-emerald-300 mb-2">
                      {edu.status}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      {edu.degree}
                    </h3>
                    <p className="mt-1.5 flex items-center gap-2 text-base font-medium text-cyan-300">
                      <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{edu.institution}</span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap md:flex-col items-start md:items-end gap-2 text-sm text-slate-300 shrink-0">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5">
                    <Calendar className="w-4 h-4 text-purple-300" aria-hidden="true" />
                    <span>{edu.duration}</span>
                  </span>
                  <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-slate-300">
                    {edu.grade}
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-white/10">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                  <BookMarked className="w-4 h-4 text-cyan-400" aria-hidden="true" />
                  <span>Core Coursework</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {edu.coursework.map((course) => (
                    <span
                      key={course}
                      className="rounded-lg border border-white/10 bg-slate-950/60 px-3 py-1.5 text-xs font-medium text-slate-200"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
