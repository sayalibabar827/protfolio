import { BookOpen, Compass, Target } from 'lucide-react';
import { aboutData } from '../../data/portfolioData';
import { GlassCard } from '../ui/GlassCard';
import { SectionHeading } from '../ui/SectionHeading';

const highlightIcons = [BookOpen, Compass, Target];

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={aboutData.eyebrow}
          heading={aboutData.heading}
          description={aboutData.description}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Narrative card */}
          <GlassCard hover={false} className="lg:col-span-7 p-6 sm:p-8 space-y-5">
            {aboutData.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base text-slate-300 leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </GlassCard>

          {/* Highlight cards */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            {aboutData.highlights.map((item, idx) => {
              const Icon = highlightIcons[idx % highlightIcons.length];
              return (
                <GlassCard
                  key={item.label}
                  delay={idx * 0.08}
                  className="p-5 flex items-start gap-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-gradient-to-br from-purple-500/20 via-blue-500/20 to-cyan-500/20 text-cyan-300">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {item.label}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-white">
                      {item.value}
                    </h3>
                    <p className="mt-0.5 text-sm text-slate-400">{item.detail}</p>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
