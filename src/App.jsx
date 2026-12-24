import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutEducation from './components/AboutEducation';
import SkillsGrid from './components/SkillsGrid';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import CertificationsSection from './components/CertificationsSection';
import ExtracurricularsSection from './components/ExtracurricularsSection';
import ContactFooter from './components/ContactFooter';
import BackToTop from './components/BackToTop';
import { personalInfo } from './data/portfolioData';

// Lazy-loaded below-the-fold sections, drawers, and modals for fast initial load
const GitHubActivitySection = lazy(() =>
  import('./components/GitHubActivitySection')
);
const RecruiterQuickView = lazy(() =>
  import('./components/RecruiterQuickView')
);
const ResumeModal = lazy(() => import('./components/ResumeModal'));
const CommandPalette = lazy(() => import('./components/CommandPalette'));
const RecruiterAssistant = lazy(() =>
  import('./components/RecruiterAssistant')
);
const EngineeringTerminal = lazy(() =>
  import('./components/EngineeringTerminal')
);

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [recruiterMode, setRecruiterMode] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('portfolio-theme') === 'light'
        ? 'light'
        : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.remove('dark');
      root.classList.add('light');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
    }

    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', theme === 'light' ? '#F8FAFC' : '#0A0A0A');
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''), 2500);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      showToast('Email copied to clipboard');
    } catch {
      window.location.href = `mailto:${personalInfo.email}`;
    }
  }, [showToast]);

  // Global keyboard shortcuts: Ctrl/Cmd+K (Command Palette) & ~ (Engineering Terminal)
  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setResumeOpen(false);
        setTerminalOpen(false);
        setPaletteOpen((prev) => !prev);
        return;
      }

      const target = e.target;
      const isTyping =
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (!isTyping && e.key === '~') {
        e.preventDefault();
        setResumeOpen(false);
        setPaletteOpen(false);
        setTerminalOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5] antialiased">
      {/* Accessible Skip-to-Content Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-emerald-500 focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#0A0A0A]"
      >
        Skip to content
      </a>

      <ScrollProgress />

      <Navbar
        onOpenResume={() => setResumeOpen(true)}
        onOpenCommandPalette={() => setPaletteOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
        recruiterMode={recruiterMode}
        onToggleRecruiterMode={() => setRecruiterMode((prev) => !prev)}
      />

      <main id="main-content" tabIndex={-1} className="pt-16 outline-none">
        {recruiterMode ? (
          <Suspense fallback={null}>
            <RecruiterQuickView
              onOpenResume={() => setResumeOpen(true)}
              onCopyEmail={handleCopyEmail}
              onSwitchToFull={() => setRecruiterMode(false)}
            />
          </Suspense>
        ) : (
          <>
            <Hero
              onOpenResume={() => setResumeOpen(true)}
              recruiterMode={recruiterMode}
              onSetRecruiterMode={setRecruiterMode}
            />
            <AboutEducation />
            <SkillsGrid />
            <ProjectsSection />
            <Suspense fallback={null}>
              <GitHubActivitySection />
            </Suspense>
            <ExperienceSection />
            <CertificationsSection />
            <ExtracurricularsSection />
            <ContactFooter
              onCopyEmail={handleCopyEmail}
              onOpenTerminal={() => setTerminalOpen(true)}
            />
          </>
        )}
      </main>

      {/* Lazy-Loaded Modals & Interactive Widgets */}
      <Suspense fallback={null}>
        <ResumeModal
          isOpen={resumeOpen}
          onClose={() => setResumeOpen(false)}
        />

        <CommandPalette
          isOpen={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onOpenResume={() => setResumeOpen(true)}
          onCopyEmail={handleCopyEmail}
        />

        <EngineeringTerminal
          isOpen={terminalOpen}
          onClose={() => setTerminalOpen(false)}
          onOpenResume={() => setResumeOpen(true)}
        />

        {!recruiterMode && (
          <RecruiterAssistant onOpenResume={() => setResumeOpen(true)} />
        )}
      </Suspense>

      {/* Floating Back-to-Top Pill (visible after scrolling past Hero) */}
      {!recruiterMode && <BackToTop />}

      {/* Global Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="no-print fixed right-5 bottom-20 z-50 flex items-center gap-2.5 rounded-xl border border-emerald-500/45 bg-[#121212]/95 px-4 py-3 font-mono text-xs text-emerald-300 shadow-[0_8px_30px_rgba(0,0,0,0.6)] backdrop-blur-xl"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
              <Check className="h-3.5 w-3.5" />
            </span>
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
