import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Download, Eye, Layers, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { navLinks, personalInfo } from '../data/portfolioData';

export default function Navbar({
  onOpenResume,
  onOpenCommandPalette,
  theme,
  onToggleTheme,
  recruiterMode,
  onToggleRecruiterMode,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  // Track navbar elevation & reset spy near top of Hero
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      if (window.scrollY < 160) {
        setActiveSection('');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Interactive Section Spy via IntersectionObserver
  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.href.replace('#', ''));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const visibleMap = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleMap.set(entry.target.id, entry);
        });

        const visible = Array.from(visibleMap.values())
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top)
          );

        if (visible.length > 0) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0, 0.15, 0.35],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#262626]/90 bg-[#0A0A0A]/80 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
          : 'border-b border-[#262626]/40 bg-[#0A0A0A]/65 backdrop-blur-md'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="section-container flex h-16 items-center justify-between gap-3"
      >
        {/* Left: Brand / Name */}
        <a
          href="#"
          className="group flex shrink-0 items-center gap-2.5 rounded-lg py-1 pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
        >
          <span className="flex h-8 items-center justify-center rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-2 font-mono text-xs font-bold tracking-tight text-emerald-400 transition-colors group-hover:border-emerald-400/70 group-hover:bg-emerald-500/20">
            AK.
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-[#F5F5F5] sm:inline sm:text-base">
            {personalInfo.name}
          </span>
        </a>

        {/* Center: Smooth-Scroll Navigation Links (hidden in Recruiter Mode) */}
        {!recruiterMode ? (
          <ul className="hidden items-center justify-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`relative rounded-lg px-2.5 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-[#F5F5F5]'
                        : 'text-[#A1A1AA] hover:text-[#F5F5F5]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-emerald-400"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="hidden items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs text-emerald-300 lg:inline-flex">
            <Briefcase className="h-3.5 w-3.5" />
            <span>60-Second Recruiter View Active</span>
          </div>
        )}

        {/* Right: Quick Jump, Recruiter Mode, Theme Toggle, Preview Resume, Download & Mobile Menu */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleRecruiterMode}
            aria-pressed={recruiterMode}
            title={
              recruiterMode
                ? 'Switch to Full Showcase'
                : 'Switch to 60-Second Recruiter View'
            }
            className={`hidden items-center gap-1.5 rounded-lg border px-2.5 py-2 font-mono text-xs font-medium transition-all md:inline-flex ${
              recruiterMode
                ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                : 'border-[#262626] bg-[#121212] text-[#A1A1AA] hover:border-emerald-500/40 hover:text-[#F5F5F5]'
            }`}
          >
            {recruiterMode ? (
              <Layers className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Briefcase className="h-3.5 w-3.5 text-emerald-400" />
            )}
            <span>{recruiterMode ? 'Full Showcase' : 'Recruiter View'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#262626] bg-[#121212]/90 px-2.5 font-mono text-xs text-[#A1A1AA] transition-colors hover:border-emerald-500/40 hover:text-[#F5F5F5]"
          >
            <Search className="h-3.5 w-3.5 text-emerald-400" />
            <span className="hidden xl:inline">Quick Jump</span>
            <kbd className="rounded border border-[#262626] bg-[#0A0A0A] px-1.5 py-0.5 text-[10px] text-[#71717A]">
              Ctrl K
            </kbd>
          </button>

          {/* Dark / Light Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            title={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#262626] bg-[#121212] text-[#A1A1AA] transition-colors hover:border-emerald-500/45 hover:text-emerald-400"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="hidden items-center gap-1.5 rounded-lg border border-[#262626] bg-[#121212] px-3 py-2 font-mono text-xs font-medium text-[#F5F5F5] transition-all hover:border-indigo-500/50 hover:text-indigo-300 sm:inline-flex"
          >
            <Eye className="h-3.5 w-3.5 text-indigo-400" />
            <span>Preview Resume</span>
          </button>

          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            download={personalInfo.resumeFileName}
            aria-label="Download Resume PDF"
            title="Download Resume PDF"
            className="hidden items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 font-mono text-xs font-medium text-emerald-300 transition-all hover:border-emerald-400 hover:bg-emerald-500/20 hover:shadow-[0_0_24px_-6px_rgba(16,185,129,0.5)] sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#262626] bg-[#121212] text-[#F5F5F5] transition-colors hover:border-emerald-500/40 lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[#262626] bg-[#0A0A0A]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="section-container flex flex-col gap-1 py-4">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleLinkClick}
                    className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-emerald-500/10 text-emerald-300'
                        : 'text-[#A1A1AA] hover:bg-[#121212] hover:text-[#F5F5F5]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  handleLinkClick();
                  onToggleRecruiterMode();
                }}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-3 py-2 font-mono text-xs font-medium text-emerald-300"
              >
                <Briefcase className="h-3.5 w-3.5" />
                <span>
                  {recruiterMode
                    ? 'Switch to Full Showcase'
                    : '60-Second Recruiter View'}
                </span>
              </button>

              <div className="mt-2 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    handleLinkClick();
                    onOpenResume();
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-3 py-2.5 font-mono text-xs font-medium text-indigo-300"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Preview</span>
                </button>

                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download={personalInfo.resumeFileName}
                  onClick={handleLinkClick}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-2.5 font-mono text-xs font-medium text-emerald-300"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Resume</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
