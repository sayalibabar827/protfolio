import { motion } from 'motion/react';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';

export function HeroSection({ onDownloadResume }) {
  return (
    <section
      id="home"
      className="relative pt-12 pb-20 sm:pt-20 sm:pb-28 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Text & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-400/25 bg-purple-500/10 px-4 py-1.5 text-xs font-semibold text-purple-200 mb-6">
              <Sparkles className="w-3.5 h-3.5 text-cyan-300" aria-hidden="true" />
              <span>{personalInfo.availability}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
              Hi, I&apos;m{' '}
              <span className="text-gradient-accent">{personalInfo.name}</span>
            </h1>

            <p className="mt-4 text-lg sm:text-xl font-semibold text-slate-200">
              {personalInfo.title}
            </p>

            <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {personalInfo.introduction}
            </p>

            <div className="mt-4 inline-flex items-center justify-center lg:justify-start gap-2 text-sm text-slate-400">
              <MapPin className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
              <span>{personalInfo.location}</span>
            </div>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-900/40 hover:brightness-110 transition-all cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Resume</span>
              </button>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-slate-100 hover:bg-white/10 hover:border-cyan-400/40 transition-all"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <span className="text-xs font-medium uppercase tracking-wider text-slate-500 mr-1">
                Connect:
              </span>
              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/70 px-3.5 py-2 text-sm text-slate-300 hover:border-cyan-400/40 hover:text-white transition-colors"
              >
                <Github className="w-4 h-4 text-cyan-300" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/70 px-3.5 py-2 text-sm text-slate-300 hover:border-cyan-400/40 hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4 text-blue-400" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${personalInfo.social.email}`}
                aria-label="Email contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/70 px-3.5 py-2 text-sm text-slate-300 hover:border-cyan-400/40 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-purple-400" aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Profile Photo Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80">
              {/* Ambient gradient halo */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-purple-600/40 via-blue-500/30 to-cyan-400/40 blur-2xl opacity-70"
              />

              {/* Outer glass frame */}
              <div className="relative h-full w-full rounded-3xl p-1 bg-gradient-to-br from-purple-500/70 via-blue-500/60 to-cyan-400/70 shadow-2xl">
                <div className="h-full w-full overflow-hidden rounded-[1.35rem] bg-[#0B1120] border border-white/10">
                  <img
                    src={personalInfo.profilePhoto}
                    alt={`${personalInfo.name} profile portrait`}
                    className="h-full w-full object-cover"
                    loading="eager"
                  />
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-slate-900/90 px-4 py-2 text-xs font-medium text-slate-200 shadow-xl backdrop-blur-xl">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 mr-2 align-middle" />
                TKIET Warananagar &middot; CSE
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
