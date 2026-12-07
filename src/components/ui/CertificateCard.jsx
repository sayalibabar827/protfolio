import { Award, Calendar, ExternalLink } from 'lucide-react';
import { GlassCard } from './GlassCard';

export function CertificateCard({ certificate, index = 0 }) {
  return (
    <GlassCard delay={index * 0.08} className="flex flex-col justify-between p-6">
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-400/25 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 text-cyan-300">
            <Award className="w-5 h-5" aria-hidden="true" />
          </div>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
            {certificate.category}
          </span>
        </div>

        <h3 className="text-lg font-bold text-white leading-snug">
          {certificate.title}
        </h3>

        <p className="mt-1.5 text-sm font-medium text-cyan-300">
          {certificate.issuer}
        </p>

        <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-400">
          <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{certificate.date}</span>
        </div>

        <p className="mt-4 text-sm text-slate-400 leading-relaxed">
          {certificate.summary}
        </p>
      </div>

      {certificate.credentialUrl && (
        <div className="mt-5 pt-4 border-t border-white/10">
          <a
            href={certificate.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 hover:text-cyan-200 transition-colors"
          >
            <span>Verify Credential</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      )}
    </GlassCard>
  );
}
