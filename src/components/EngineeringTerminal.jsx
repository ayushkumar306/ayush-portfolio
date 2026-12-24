import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, X } from 'lucide-react';
import {
  aboutData,
  certificationsData,
  certificationsDriveUrl,
  experienceData,
  personalInfo,
  projectsData,
  skillCategories,
} from '../data/portfolioData';
import { useFocusTrap } from '../hooks/useFocusTrap';

const COMMAND_LIST = [
  'help',
  'whoami',
  'skills',
  'projects',
  'experience',
  'certs',
  'contact',
  'resume',
  'clear',
];

function evaluateCommand(rawCmd, onOpenResume) {
  const cmd = rawCmd.trim().toLowerCase();
  const edu = aboutData.education[0];

  switch (cmd) {
    case 'help':
      return {
        lines: [
          'Available commands:',
          '  whoami      — Profile, university, CGPA & focus',
          '  skills      — Technical skills across all 5 categories',
          '  projects    — MockHire AI & FitZone with links',
          '  experience  — 3Skill AI/ML internship & JU Rhythm leadership',
          '  certs       — All 6 verified certifications + Drive link',
          '  contact     — Email, phone & social links',
          '  resume      — Open Resume PDF preview & download link',
          '  clear       — Clear terminal output',
        ],
      };

    case 'whoami':
      return {
        lines: [
          `Name       : ${personalInfo.name}`,
          `Role       : ${personalInfo.role}`,
          `Location   : ${personalInfo.location}`,
          `Education  : ${edu.degree} @ ${edu.institution} (${edu.period})`,
          `Standing   : ${edu.score}`,
          `Status     : Open to Full Stack & AI Engineering Roles`,
        ],
      };

    case 'skills':
      return {
        lines: skillCategories.map(
          (cat) => `${cat.title.padEnd(20, ' ')} :: ${cat.skills.join(', ')}`
        ),
      };

    case 'projects':
      return {
        lines: projectsData.map(
          (p, i) => `0${i + 1}. ${p.title} [${p.year}] — ${p.category}`
        ),
        links: [
          {
            label: 'MockHire AI (Live Demo)',
            href: projectsData[0].liveUrl,
            external: true,
          },
          {
            label: 'MockHire AI (GitHub)',
            href: projectsData[0].githubUrl,
            external: true,
          },
          {
            label: 'FitZone (Live Demo)',
            href: projectsData[1].liveUrl,
            external: true,
          },
          {
            label: 'FitZone (GitHub)',
            href: projectsData[1].githubUrl,
            external: true,
          },
        ],
      };

    case 'experience':
      return {
        lines: experienceData.map(
          (e) => `• ${e.role} @ ${e.organization} (${e.period})\n  ${e.summary}`
        ),
      };

    case 'certs':
      return {
        lines: certificationsData.map(
          (c, i) => `0${i + 1}. ${c.title} — ${c.issuer} (${c.date})`
        ),
        links: [
          {
            label: 'View All Certificates (Google Drive)',
            href: certificationsDriveUrl,
            external: true,
          },
        ],
      };

    case 'contact':
      return {
        lines: [
          `Email    : ${personalInfo.email}`,
          `Phone    : ${personalInfo.phone}`,
          `Location : ${personalInfo.location}`,
        ],
        links: personalInfo.socials
          .filter((s) => s.label !== 'Email')
          .map((s) => ({
            label: `${s.label} (${s.handle})`,
            href: s.url,
            external: true,
          })),
      };

    case 'resume':
      onOpenResume();
      return {
        lines: [
          `Opening Resume Preview (${personalInfo.resumeFileName})...`,
        ],
        links: [
          {
            label: 'Download /resume/Ayush_Kumar_Resume.pdf',
            href: personalInfo.resumeUrl,
            download: true,
          },
        ],
      };

    default:
      return {
        error: true,
        lines: [
          `Command not found: "${cmd}". Type "help" to list available commands.`,
        ],
      };
  }
}

export default function EngineeringTerminal({ isOpen, onClose, onOpenResume }) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [entries, setEntries] = useState([
    {
      id: 'init',
      command: null,
      lines: [
        'Ayush Kumar Interactive Portfolio Shell v1.0',
        'Type "help" for available commands or press ESC to close.',
      ],
    },
  ]);

  const panelRef = useRef(null);
  const inputRef = useRef(null);
  const scrollRef = useRef(null);

  useFocusTrap(isOpen, panelRef, onClose, {
    initialFocusRef: inputRef,
  });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [entries, isOpen]);

  const runCommand = (rawCmd) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    setHistory((prev) => [trimmed, ...prev]);
    setHistoryIdx(-1);

    if (trimmed.toLowerCase() === 'clear') {
      setEntries([]);
      setInput('');
      return;
    }

    const result = evaluateCommand(trimmed, () => {
      onClose();
      onOpenResume();
    });

    setEntries((prev) => [
      ...prev,
      {
        id: `cmd-${Date.now()}`,
        command: trimmed,
        ...result,
      },
    ]);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(next);
      setInput(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setInput(history[next]);
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Interactive Engineering Terminal"
          className="no-print fixed inset-0 z-50 flex items-end justify-center p-3 sm:items-center sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            ref={panelRef}
            tabIndex={-1}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="terminal-dark relative z-10 flex h-[72vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#262626] bg-[#0A0A0A] shadow-2xl outline-none"
          >
            {/* Title Bar */}
            <div className="flex items-center justify-between border-b border-[#262626] bg-[#121212] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs text-[#A1A1AA]">
                  <Terminal className="h-3.5 w-3.5 text-emerald-400" />
                  ayush@portfolio:~
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close engineering terminal"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#262626] bg-[#0A0A0A] text-[#A1A1AA] transition-colors hover:border-emerald-500/45 hover:text-[#F5F5F5]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Quick Command Chips */}
            <div className="flex flex-wrap gap-1.5 border-b border-[#262626] bg-[#0A0A0A] px-4 py-2">
              {COMMAND_LIST.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => runCommand(cmd)}
                  className="rounded border border-[#262626] bg-[#121212] px-2 py-0.5 font-mono text-[11px] text-[#A1A1AA] transition-colors hover:border-emerald-500/50 hover:text-emerald-300"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Scrollable Output */}
            <div
              ref={scrollRef}
              onClick={() => inputRef.current?.focus()}
              className="flex-1 cursor-text space-y-4 overflow-y-auto p-4 font-mono text-xs leading-relaxed"
            >
              {entries.map((entry) => (
                <div key={entry.id} className="space-y-1.5">
                  {entry.command && (
                    <div className="flex items-center gap-2 text-[#F5F5F5]">
                      <span className="text-emerald-400">ayush@dev:~$</span>
                      <span>{entry.command}</span>
                    </div>
                  )}

                  <div
                    className={`space-y-1 whitespace-pre-wrap ${
                      entry.error ? 'text-rose-400' : 'text-[#D4D4D8]'
                    }`}
                  >
                    {entry.lines.map((line, i) => (
                      <div key={i}>{line}</div>
                    ))}
                  </div>

                  {entry.links && entry.links.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {entry.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target={link.external || link.download ? '_blank' : undefined}
                          rel={link.external || link.download ? 'noopener noreferrer' : undefined}
                          download={link.download ? personalInfo.resumeFileName : undefined}
                          className="rounded border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1 text-[11px] text-emerald-300 underline-offset-2 hover:bg-emerald-500/20 hover:underline"
                        >
                          → {link.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Prompt Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCommand(input);
              }}
              className="flex items-center gap-2 border-t border-[#262626] bg-[#121212] px-4 py-3 font-mono text-xs"
            >
              <span className="shrink-0 text-emerald-400">ayush@dev:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Enter command (e.g. whoami, projects, help)..."
                aria-label="Terminal command input"
                className="w-full bg-transparent text-[#F5F5F5] placeholder-[#71717A] outline-none"
              />
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
