import { ArrowUp, Code2, Github, Linkedin, Mail } from 'lucide-react';
import { navigationLinks, personalInfo } from '../../data/portfolioData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#050811]/90">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 text-white font-bold"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-400">
                <Code2 className="w-4 h-4 text-white" aria-hidden="true" />
              </span>
              <span className="font-display text-base">{personalInfo.name}</span>
            </a>
            <p className="mt-2 text-sm text-slate-400 max-w-md">
              {personalInfo.title} &middot; Tatyasaheb Kore Institute of Engineering and Technology, Warananagar.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
            {navigationLinks.slice(0, 5).map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="hover:text-cyan-300 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${personalInfo.social.email}`}
              aria-label="Send email"
              className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-slate-300 hover:border-cyan-400/40 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-slate-300 hover:border-cyan-400/40 hover:text-white transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-slate-300 hover:border-cyan-400/40 hover:text-white transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="rounded-xl border border-cyan-400/30 bg-cyan-500/10 p-2.5 text-cyan-300 hover:bg-cyan-500/20 transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {currentYear} {personalInfo.name}. Built with React, Vite &amp; Tailwind CSS v4.
          </p>
          <p>Personal details and links are configurable in src/data/portfolioData.js</p>
        </div>
      </div>
    </footer>
  );
}
