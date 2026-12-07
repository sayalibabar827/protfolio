import { CheckCircle2, Sparkles, Users } from 'lucide-react';
import { leadershipData } from '../../data/portfolioData';
import { GlassCard } from '../ui/GlassCard';
import { SectionHeading } from '../ui/SectionHeading';

export function LeadershipSection() {
  return (
    <section id="leadership" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={leadershipData.eyebrow}
          heading={leadershipData.heading}
          description={leadershipData.description}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {leadershipData.activities.map((activity, idx) => (
            <GlassCard key={activity.id} delay={idx * 0.1} className="p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/25 bg-gradient-to-br from-purple-500/20 to-blue-500/20 text-blue-300">
                    {idx === 0 ? (
                      <Sparkles className="w-5 h-5" aria-hidden="true" />
                    ) : (
                      <Users className="w-5 h-5" aria-hidden="true" />
                    )}
                  </div>
                  <span className="rounded-full border border-purple-400/25 bg-purple-500/10 px-3 py-1 text-xs font-semibold text-purple-200">
                    {activity.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white">
                  {activity.role}{' '}
                  <span className="text-cyan-300 font-semibold">
                    &mdash; {activity.organization}
                  </span>
                </h3>

                <p className="mt-1 text-xs font-medium text-slate-400">
                  {activity.period}
                </p>

                <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                  {activity.description}
                </p>

                <ul className="mt-5 space-y-2">
                  {activity.highlights.map((point, pointIdx) => (
                    <li
                      key={pointIdx}
                      className="flex items-start gap-2.5 text-sm text-slate-300"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
