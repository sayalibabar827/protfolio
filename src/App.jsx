import { useCallback, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { EducationSection } from './components/sections/EducationSection';
import { LeadershipSection } from './components/sections/LeadershipSection';
import { CertificationsSection } from './components/sections/CertificationsSection';
import { ContactSection } from './components/sections/ContactSection';
import { ProjectModal } from './components/ui/ProjectModal';
import { Toast } from './components/ui/Toast';
import { downloadResumePdf } from './utils/resumeGenerator';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 3500);
  }, []);

  const handleDownloadResume = useCallback(() => {
    downloadResumePdf();
    showToast('Resume PDF generated and downloaded.');
  }, [showToast]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#060913] text-slate-100 bg-grid-pattern">
        {/* Ambient radial mesh glows */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
          <div className="absolute -top-40 left-1/4 h-[28rem] w-[28rem] rounded-full bg-purple-600/15 blur-[130px]" />
          <div className="absolute top-1/3 -right-32 h-[30rem] w-[30rem] rounded-full bg-blue-600/15 blur-[140px]" />
          <div className="absolute bottom-0 left-1/3 h-[26rem] w-[26rem] rounded-full bg-cyan-500/10 blur-[130px]" />
        </div>

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-slate-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-cyan-300 focus:border focus:border-cyan-400"
        >
          Skip to main content
        </a>

        <Navbar onDownloadResume={handleDownloadResume} />

        <main id="main-content" className="relative z-10">
          <HeroSection onDownloadResume={handleDownloadResume} />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <EducationSection />
          <LeadershipSection />
          <CertificationsSection />
          <ContactSection onNotify={showToast} />
        </main>

        <Footer />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <Toast
          message={toastMessage}
          onDismiss={() => setToastMessage('')}
        />
      </div>
    </MotionConfig>
  );
}
