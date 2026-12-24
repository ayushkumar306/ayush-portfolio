import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bot,
  Download,
  ExternalLink,
  Eye,
  MessageSquareText,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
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

const QUICK_PROMPTS = [
  'Tell me about MockHire AI',
  'What is your tech stack?',
  'Are you open to internships/roles?',
  'Show your certifications',
];

function buildAnswer(rawQuery) {
  const q = rawQuery.toLowerCase();
  const mockHire = projectsData.find((p) => p.id === 'mockhire-ai');
  const fitZone = projectsData.find((p) => p.id === 'fitzone');
  const internship = experienceData.find((e) => e.id === 'exp-1');
  const leadership = experienceData.find((e) => e.id === 'pos-1');
  const edu = aboutData.education[0];

  if (q.includes('mockhire') || q.includes('interview') || q.includes('langgraph') || q.includes('rag') || q.includes('docker')) {
    return {
      text: `${mockHire.title} (${mockHire.year}) is Ayush's flagship Agentic AI platform. It uses a React/Monaco UI with live SSE telemetry, Express API (JWT/scrypt auth), PostgreSQL (pgvector) Hybrid RAG (RRF), Redis BullMQ, and a cyclic LangGraph state machine with HITL review gates for adaptive 5-axis SVG scorecards. Code submissions run inside isolated Python 3.12, C++20, and Java 21 Dockerode sandboxes, backed by 43 Vitest tests automated via GitHub Actions.`,
      actions: [
        { label: 'Jump to Projects', href: '#projects' },
        { label: 'Live Demo', href: mockHire.liveUrl, external: true },
        { label: 'GitHub', href: mockHire.githubUrl, external: true },
      ],
    };
  }

  if (q.includes('fitzone') || q.includes('gym') || q.includes('razorpay') || q.includes('payment')) {
    return {
      text: `${fitZone.title} (${fitZone.year}) is a responsive MERN gym membership platform featuring JWT/bcrypt role-based auth, member dashboards (validity tracking, history, renewals), and an admin panel. It implements secure Razorpay checkout with backend signature verification, webhook idempotency, and automated non-overlapping membership scheduling.`,
      actions: [
        { label: 'Jump to Projects', href: '#projects' },
        { label: 'Live Demo', href: fitZone.liveUrl, external: true },
      ],
    };
  }

  if (q.includes('stack') || q.includes('skill') || q.includes('language') || q.includes('tech')) {
    const summary = skillCategories
      .map((cat) => `${cat.title}: ${cat.skills.join(', ')}`)
      .join(' • ');
    return {
      text: `Ayush's technical stack spans MERN + Agentic AI — ${summary}.`,
      actions: [
        { label: 'Jump to Skills', href: '#skills' },
        { label: 'Jump to Projects', href: '#projects' },
      ],
    };
  }

  if (
    q.includes('open') ||
    q.includes('hire') ||
    q.includes('role') ||
    q.includes('internship') ||
    q.includes('job') ||
    q.includes('available') ||
    q.includes('3skill')
  ) {
    return {
      text: `Yes! Ayush is currently open to Full Stack & AI Engineering internships and full-time roles. He completed an ${internship.role} internship at ${internship.organization} (${internship.period}) building ML models with Pandas, NumPy, and Scikit-learn integrated with the MERN stack, and maintains an ${edu.score} in ${edu.degree} at ${edu.institution}.`,
      actions: [
        { label: 'Preview Resume', type: 'previewResume' },
        { label: 'Download Resume PDF', href: personalInfo.resumeUrl, download: true },
        { label: 'Contact Ayush', href: '#contact' },
      ],
    };
  }

  if (q.includes('cert') || q.includes('google') || q.includes('ibm') || q.includes('udemy')) {
    const list = certificationsData
      .map((c) => `${c.title} (${c.issuer}, ${c.date})`)
      .join('; ');
    return {
      text: `Ayush holds ${certificationsData.length} verified certifications: ${list}.`,
      actions: [
        { label: 'Jump to Certifications', href: '#certifications' },
        { label: 'Drive Folder', href: certificationsDriveUrl, external: true },
      ],
    };
  }

  if (q.includes('education') || q.includes('cgpa') || q.includes('jecrc') || q.includes('college') || q.includes('degree')) {
    return {
      text: `Ayush is pursuing a ${edu.degree} at ${edu.institution}, ${edu.location} (${edu.period}) with a ${edu.score}.`,
      actions: [
        { label: 'Jump to About & Education', href: '#about' },
        { label: 'Download Resume PDF', href: personalInfo.resumeUrl, download: true },
      ],
    };
  }

  if (q.includes('lead') || q.includes('rhythm') || q.includes('extra') || q.includes('hackathon') || q.includes('sih') || q.includes('experience')) {
    return {
      text: `Alongside his ${internship.role} internship at ${internship.organization} (${internship.period}), Ayush served as ${leadership.role} at ${leadership.organization} (2025), managing crowd flow and logistics for 10,000+ attendees. He is also an Event Lead for JU Rhythm 2026, Core Team Member of the AI & ML Community, and a Smart India Hackathon (SIH) 2025 participant.`,
      actions: [
        { label: 'Jump to Experience', href: '#experience' },
        { label: 'Extra-Curriculars', href: '#extracurriculars' },
      ],
    };
  }

  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('linkedin') || q.includes('github') || q.includes('leetcode') || q.includes('resume')) {
    return {
      text: `You can reach Ayush at ${personalInfo.email} or ${personalInfo.phone} (${personalInfo.location}), or connect via GitHub, LinkedIn, and LeetCode.`,
      actions: [
        { label: 'Jump to Contact', href: '#contact' },
        { label: 'Preview Resume', type: 'previewResume' },
        { label: 'Download Resume PDF', href: personalInfo.resumeUrl, download: true },
      ],
    };
  }

  return {
    text: `Ayush Kumar is a ${personalInfo.role} (${edu.score}, ${edu.institution}) specializing in React.js, Node.js, Express.js, MongoDB, PostgreSQL (pgvector), Hybrid RAG, and LangGraph. Ask about MockHire AI, FitZone, his 3Skill AI/ML internship, tech stack, or certifications!`,
    actions: [
      { label: 'Jump to Projects', href: '#projects' },
      { label: 'Preview Resume', type: 'previewResume' },
      { label: 'Download Resume PDF', href: personalInfo.resumeUrl, download: true },
    ],
  };
}

export default function RecruiterAssistant({ onOpenResume }) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      text: "Hi! I'm Ayush's portfolio assistant. Ask me about MockHire AI, FitZone, his MERN & Agentic AI stack, 3Skill internship, 8.14 CGPA, or certifications.",
      actions: [
        { label: 'Preview Resume', type: 'previewResume' },
        { label: 'Download Resume PDF', href: personalInfo.resumeUrl, download: true },
      ],
    },
  ]);

  const scrollRef = useRef(null);
  const drawerRef = useRef(null);
  const inputRef = useRef(null);

  const handleClose = useCallback(() => setIsOpen(false), []);

  useFocusTrap(isOpen, drawerRef, handleClose, {
    lockScroll: false,
    initialFocusRef: inputRef,
  });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const sendQuestion = (questionText) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;

    const reply = buildAnswer(trimmed);
    const ts = Date.now();

    setMessages((prev) => [
      ...prev,
      { id: `u-${ts}`, role: 'user', text: trimmed },
      { id: `a-${ts + 1}`, role: 'assistant', ...reply },
    ]);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendQuestion(input);
  };

  const handleActionClick = (action) => {
    if (action.type === 'previewResume') {
      onOpenResume();
      return;
    }
    if (action.href && action.href.startsWith('#')) {
      const target = document.querySelector(action.href);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="no-print fixed right-5 bottom-5 z-40">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={drawerRef}
            role="dialog"
            aria-modal="false"
            aria-label="Ask Ayush's Portfolio Assistant"
            tabIndex={-1}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel mb-3 flex max-h-[75vh] w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl border border-[#262626] bg-[#121212]/95 shadow-2xl outline-none sm:w-[400px]"
          >
            {/* Assistant Header */}
            <div className="flex items-center justify-between border-b border-[#262626] bg-[#0A0A0A]/90 px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-emerald-500/40 bg-emerald-500/15 text-emerald-400">
                  <Bot className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-xs font-semibold text-[#F5F5F5]">
                    Ask Ayush&apos;s Portfolio
                  </div>
                  <div className="font-mono text-[10px] text-emerald-400">
                    Instant Resume Q&amp;A · Offline
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close portfolio assistant"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#262626] bg-[#121212] text-[#A1A1AA] transition-colors hover:border-emerald-500/40 hover:text-[#F5F5F5]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages Thread */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-3 overflow-y-auto p-4"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-emerald-500 font-medium text-[#0A0A0A]'
                        : 'border border-[#262626] bg-[#0A0A0A]/90 text-[#D4D4D8]'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {msg.actions && msg.actions.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {msg.actions.map((action) =>
                        action.type === 'previewResume' ? (
                          <button
                            key={action.label}
                            type="button"
                            onClick={() => handleActionClick(action)}
                            className="inline-flex items-center gap-1 rounded-lg border border-indigo-500/35 bg-indigo-500/10 px-2.5 py-1 font-mono text-[11px] text-indigo-300 transition-colors hover:bg-indigo-500/20"
                          >
                            <Eye className="h-3 w-3" />
                            <span>{action.label}</span>
                          </button>
                        ) : (
                          <a
                            key={action.label}
                            href={action.href}
                            target={action.external || action.download ? '_blank' : undefined}
                            rel={action.external || action.download ? 'noopener noreferrer' : undefined}
                            download={action.download ? personalInfo.resumeFileName : undefined}
                            onClick={() => {
                              if (action.href?.startsWith('#')) {
                                handleActionClick(action);
                              }
                            }}
                            className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-300 transition-colors hover:bg-emerald-500/20"
                          >
                            {action.download ? (
                              <Download className="h-3 w-3" />
                            ) : action.external ? (
                              <ExternalLink className="h-3 w-3" />
                            ) : null}
                            <span>{action.label}</span>
                          </a>
                        )
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Quick Prompt Chips */}
            <div className="border-t border-[#262626] bg-[#0A0A0A]/60 px-3 py-2.5">
              <div className="mb-1.5 flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                <Sparkles className="h-3 w-3 text-emerald-400" />
                <span>Quick Prompts</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendQuestion(prompt)}
                    className="rounded-full border border-[#262626] bg-[#121212] px-2.5 py-1 font-mono text-[10px] text-[#A1A1AA] transition-colors hover:border-emerald-500/50 hover:text-emerald-300"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Bar */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-[#262626] bg-[#0A0A0A]/90 p-3"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills, CGPA..."
                className="w-full rounded-xl border border-[#262626] bg-[#121212] px-3 py-2 text-xs text-[#F5F5F5] placeholder-[#71717A] outline-none focus:border-emerald-500/55"
              />
              <button
                type="submit"
                aria-label="Send question"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-[#0A0A0A] transition-colors hover:bg-emerald-400"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Launcher Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close portfolio assistant' : "Ask Ayush's Portfolio"}
        className="group ml-auto flex items-center gap-2.5 rounded-full border border-emerald-500/45 bg-[#121212]/90 px-4 py-3 font-mono text-xs font-medium text-[#F5F5F5] shadow-[0_12px_32px_rgba(0,0,0,0.55)] backdrop-blur-xl transition-all hover:border-emerald-400 hover:shadow-[0_0_28px_-4px_rgba(16,185,129,0.55)]"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
          {isOpen ? (
            <X className="h-3.5 w-3.5" />
          ) : (
            <MessageSquareText className="h-3.5 w-3.5" />
          )}
        </span>
        <span>{isOpen ? 'Close Assistant' : "Ask Ayush's Portfolio"}</span>
      </button>
    </div>
  );
}
