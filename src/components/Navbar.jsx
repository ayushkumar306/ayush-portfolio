import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { navLinks, personalInfo } from '../data/portfolioData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const offsets = navLinks
        .map((link) => {
          const el = document.querySelector(link.href);
          if (!el) return null;
          const rect = el.getBoundingClientRect();
          return { href: link.href, top: rect.top };
        })
        .filter(Boolean);

      const current = offsets.reduce((closest, item) => {
        if (item.top <= 140) return item;
        return closest;
      }, null);

      setActiveSection(current ? current.href : '');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#262626]/90 bg-[#0A0A0A]/80 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
          : 'border-b border-[#262626]/40 bg-[#0A0A0A]/65 backdrop-blur-md'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="section-container flex h-16 items-center justify-between gap-4"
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

        {/* Center: Smooth-Scroll Navigation Links */}
        <ul className="hidden items-center justify-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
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

        {/* Right: Resume Download CTA & Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            download={personalInfo.resumeFileName}
            className="hidden items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2 font-mono text-xs font-medium text-emerald-300 transition-all hover:border-emerald-400 hover:bg-emerald-500/20 hover:shadow-[0_0_24px_-6px_rgba(16,185,129,0.5)] sm:inline-flex"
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

              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download={personalInfo.resumeFileName}
                onClick={handleLinkClick}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 font-mono text-xs font-medium text-emerald-300"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Resume</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
