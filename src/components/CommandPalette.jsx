import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  Copy,
  CornerDownLeft,
  ExternalLink,
  FileText,
  Github,
  Hash,
  Linkedin,
  Search,
  X,
} from 'lucide-react';
import { navLinks, personalInfo, projectsData } from '../data/portfolioData';
import { useFocusTrap } from '../hooks/useFocusTrap';

export default function CommandPalette({
  isOpen,
  onClose,
  onOpenResume,
  onCopyEmail,
}) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef(null);
  const inputRef = useRef(null);

  useFocusTrap(isOpen, dialogRef, onClose, {
    initialFocusRef: inputRef,
  });

  const actions = useMemo(() => {
    const sectionActions = navLinks.map((link) => ({
      id: `nav-${link.href}`,
      group: 'Sections',
      label: `Jump to ${link.label}`,
      hint: link.href,
      icon: Hash,
      run: () => {
        const el = document.querySelector(link.href);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
        onClose();
      },
    }));

    const quickActions = [
      {
        id: 'action-copy-email',
        group: 'Quick Actions',
        label: `Copy Email (${personalInfo.email})`,
        hint: 'Clipboard',
        icon: Copy,
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'action-preview-resume',
        group: 'Quick Actions',
        label: 'Preview Resume PDF',
        hint: 'In-page viewer',
        icon: FileText,
        run: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'action-open-resume',
        group: 'Quick Actions',
        label: 'Open Resume PDF in New Tab',
        hint: 'PDF',
        icon: ExternalLink,
        run: () => {
          window.open(personalInfo.resumeUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    const socialMap = [
      { label: 'GitHub', icon: Github },
      { label: 'LinkedIn', icon: Linkedin },
      { label: 'LeetCode', icon: Code2 },
    ];

    const linkActions = socialMap
      .map((entry) => {
        const found = personalInfo.socials.find((s) => s.label === entry.label);
        if (!found) return null;
        return {
          id: `link-${entry.label.toLowerCase()}`,
          group: 'Profiles',
          label: `Open ${entry.label}`,
          hint: found.handle,
          icon: entry.icon,
          run: () => {
            window.open(found.url, '_blank', 'noopener,noreferrer');
            onClose();
          },
        };
      })
      .filter(Boolean);

    const projectActions = projectsData
      .filter((p) => p.liveUrl && p.liveUrl !== '#')
      .map((p) => ({
        id: `project-live-${p.id}`,
        group: 'Live Projects',
        label: `Open ${p.title.split('–')[0].trim()} Live Demo`,
        hint: p.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, ''),
        icon: ExternalLink,
        run: () => {
          window.open(p.liveUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      }));

    return [...quickActions, ...projectActions, ...sectionActions, ...linkActions];
  }, [onClose, onCopyEmail, onOpenResume]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    setActiveIndex(0);
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;

    const handleNavKeys = (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };

    window.addEventListener('keydown', handleNavKeys);
    return () => window.removeEventListener('keydown', handleNavKeys);
  }, [isOpen, filtered, activeIndex]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Palette Surface */}
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-[#262626] bg-[#121212] shadow-2xl outline-none"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-[#262626] bg-[#0A0A0A]/80 px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-emerald-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, section, or link..."
                className="w-full bg-transparent text-sm text-[#F5F5F5] placeholder-[#71717A] outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded-md border border-[#262626] bg-[#121212] p-1 text-[#A1A1AA] transition-colors hover:text-[#F5F5F5]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-8 text-center font-mono text-xs text-[#71717A]">
                  No matching commands for &quot;{query}&quot;
                </div>
              ) : (
                <ul role="listbox" className="space-y-1">
                  {filtered.map((item, idx) => {
                    const Icon = item.icon;
                    const isSelected = idx === activeIndex;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={item.run}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                            isSelected
                              ? 'border border-emerald-500/35 bg-emerald-500/12 text-[#F5F5F5]'
                              : 'border border-transparent text-[#A1A1AA] hover:bg-[#18181B]'
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <Icon
                              className={`h-4 w-4 shrink-0 ${
                                isSelected ? 'text-emerald-400' : 'text-[#71717A]'
                              }`}
                            />
                            <div className="min-w-0">
                              <div className="truncate text-sm font-medium text-[#F5F5F5]">
                                {item.label}
                              </div>
                              <div className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                                {item.group}
                              </div>
                            </div>
                          </div>

                          <div className="flex shrink-0 items-center gap-2">
                            <span className="hidden font-mono text-[11px] text-[#A1A1AA] sm:inline">
                              {item.hint}
                            </span>
                            {isSelected && (
                              <CornerDownLeft className="h-3.5 w-3.5 text-emerald-400" />
                            )}
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-[#262626] bg-[#0A0A0A]/80 px-4 py-2.5 font-mono text-[11px] text-[#71717A]">
              <span>↑↓ Navigate · ↵ Select</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
