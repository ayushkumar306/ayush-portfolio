import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Cpu,
  ExternalLink,
  GitBranch,
  Github,
  Layers,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { SectionWrapper, SectionHeader } from './MotionPrimitives';
import { useFocusTrap } from '../hooks/useFocusTrap';

function ArchitectureModal({ project, onClose }) {
  const [selectedNodeId, setSelectedNodeId] = useState(
    project?.architecture.nodes[0]?.id || null
  );
  const modalRef = useRef(null);

  useFocusTrap(Boolean(project), modalRef, onClose);

  useEffect(() => {
    if (!project) return;
    setSelectedNodeId(project.architecture.nodes[0]?.id || null);
  }, [project]);

  if (!project) return null;

  const selectedNode =
    project.architecture.nodes.find((n) => n.id === selectedNodeId) ||
    project.architecture.nodes[0];

  const hasLiveDemo = project.liveUrl && project.liveUrl !== '#';

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="architecture-modal-title"
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        />

        {/* Case-Study / Architecture Modal */}
        <motion.div
          ref={modalRef}
          tabIndex={-1}
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.98 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#262626] bg-[#121212] shadow-2xl outline-none"
        >
          {/* Modal Header */}
          <div className="flex items-start justify-between gap-4 border-b border-[#262626] bg-[#0A0A0A]/85 px-6 py-5">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400">
                <Cpu className="h-3.5 w-3.5" />
                System Architecture &amp; Case Study
              </span>
              <h3
                id="architecture-modal-title"
                className="mt-1 text-xl font-bold text-[#F5F5F5]"
              >
                {project.title}
              </h3>
              <p className="mt-0.5 font-mono text-xs text-[#A1A1AA]">
                {project.category} · {project.year}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close architecture modal"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#262626] bg-[#121212] text-[#A1A1AA] transition-colors hover:border-emerald-500/50 hover:text-[#F5F5F5]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="space-y-6 overflow-y-auto p-6">
            {/* End-to-End System Design Flow */}
            <div className="rounded-xl border border-[#262626] bg-[#0A0A0A] p-4">
              <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-indigo-400">
                <GitBranch className="h-3.5 w-3.5" />
                <span>System Design Flow</span>
              </div>
              <p className="font-mono text-xs leading-relaxed text-[#D4D4D8]">
                {project.architecture.summary}
              </p>
            </div>

            {/* Interactive System Pipeline */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs text-[#A1A1AA]">
                <Layers className="h-3.5 w-3.5 text-emerald-400" />
                <span>Interactive Component Pipeline (click a node to inspect):</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {project.architecture.nodes.map((node, idx) => {
                  const isSelected = selectedNode?.id === node.id;
                  return (
                    <div key={node.id} className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedNodeId(node.id)}
                        className={`rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                          isSelected
                            ? 'border-emerald-400/70 bg-emerald-500/15 shadow-[0_0_20px_-6px_rgba(16,185,129,0.45)]'
                            : 'border-[#262626] bg-[#0A0A0A] hover:border-[#3F3F46]'
                        }`}
                      >
                        <div className="font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                          {node.layer}
                        </div>
                        <div
                          className={`text-xs font-semibold ${
                            isSelected ? 'text-emerald-300' : 'text-[#F5F5F5]'
                          }`}
                        >
                          {node.label}
                        </div>
                      </button>

                      {idx < project.architecture.nodes.length - 1 && (
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#52525B]" />
                      )}
                    </div>
                  );
                })}
              </div>

              {selectedNode && (
                <motion.div
                  key={selectedNode.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl border border-emerald-500/25 bg-[#0A0A0A]/90 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#F5F5F5]">
                      {selectedNode.label}
                    </span>
                    <span className="rounded-md border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[11px] text-indigo-300">
                      {selectedNode.protocol}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                    {selectedNode.detail}
                  </p>
                </motion.div>
              )}
            </div>

            {/* Design Decisions & Guardrails */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs text-[#A1A1AA]">
                <ShieldCheck className="h-3.5 w-3.5 text-indigo-400" />
                <span>Architectural Decisions &amp; Guardrails:</span>
              </div>
              <div className="space-y-2.5">
                {project.architecture.decisions.map((decision, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-[#262626] bg-[#0A0A0A]/80 p-4 text-xs leading-relaxed text-[#D4D4D8]"
                  >
                    <span className="mr-2 font-mono font-semibold text-emerald-400">
                      0{idx + 1}.
                    </span>
                    {decision}
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack Tags inside Modal */}
            <div className="space-y-2">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#71717A]">
                Tech Stack
              </div>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#262626] bg-[#0A0A0A] px-2.5 py-1 font-mono text-xs text-[#D4D4D8]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#262626] bg-[#0A0A0A]/85 px-6 py-4">
            <div className="flex flex-wrap gap-2">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#262626] bg-[#121212] px-3.5 py-2 font-mono text-xs text-[#F5F5F5] transition-colors hover:border-emerald-500/40"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={project.liveUrl}
                target={hasLiveDemo ? '_blank' : undefined}
                rel={hasLiveDemo ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2 font-mono text-xs text-emerald-300 transition-colors hover:bg-emerald-500/20"
              >
                <span>Live Demo</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[#262626] px-4 py-2 font-mono text-xs text-[#A1A1AA] transition-colors hover:text-[#F5F5F5]"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

const FILTER_OPTIONS = ['All', 'Agentic AI', 'Full-Stack MERN'];

export default function ProjectsSection() {
  const [filter, setFilter] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects =
    filter === 'All'
      ? projectsData
      : projectsData.filter((p) =>
          p.category.toLowerCase().includes(filter.toLowerCase())
        );

  return (
    <SectionWrapper id="projects" className="border-b border-[#262626]/70">
      <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeader
          eyebrow="03 // Featured Projects"
          title="Full-stack systems & agentic AI architectures."
          subtitle="Filter by domain or click View Architecture on any showcase card to explore its system design flow."
        />

        {/* Project Category Filter Pills */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2 pb-2 lg:pb-12"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = filter === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setFilter(option)}
                className={`rounded-lg border px-3.5 py-2 font-mono text-xs transition-all ${
                  isActive
                    ? 'border-emerald-500/55 bg-emerald-500/15 text-emerald-300 shadow-[0_0_20px_-6px_rgba(16,185,129,0.45)]'
                    : 'border-[#262626] bg-[#121212] text-[#A1A1AA] hover:border-[#3F3F46] hover:text-[#F5F5F5]'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      {/* Large Featured Showcase Cards */}
      <motion.div layout className="space-y-8">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => {
            const isAgentic = project.id === 'mockhire-ai';
            const hasLiveDemo = project.liveUrl && project.liveUrl !== '#';

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className={`surface-card relative overflow-hidden p-6 sm:p-8 lg:p-9 transition-all duration-300 ${
                  isAgentic
                    ? 'hover:border-emerald-500/45 hover:shadow-glow'
                    : 'hover:border-indigo-500/45 hover:shadow-glow-indigo'
                }`}
              >
                {/* Subtle Corner Accent Glow */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full blur-[100px] ${
                    isAgentic ? 'bg-emerald-500/10' : 'bg-indigo-500/10'
                  }`}
                />

                <div className="relative grid gap-8 lg:grid-cols-12">
                  {/* Main Showcase Content */}
                  <div className="flex flex-col justify-between lg:col-span-8">
                    <div>
                      {/* Tag + Date Range Row */}
                      <div className="mb-4 flex flex-wrap items-center gap-3">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-medium ${
                            isAgentic
                              ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                              : 'border-indigo-500/40 bg-indigo-500/15 text-indigo-300'
                          }`}
                        >
                          <Sparkles className="h-3 w-3" />
                          {project.category}
                        </span>

                        <span className="rounded-md border border-[#262626] bg-[#0A0A0A] px-2.5 py-1 font-mono text-xs text-[#A1A1AA]">
                          {project.year}
                        </span>

                        <span className="font-mono text-xs text-[#71717A]">
                          {project.status}
                        </span>
                      </div>

                      {/* Title & Tagline */}
                      <h3 className="text-2xl font-bold tracking-tight text-[#F5F5F5] sm:text-3xl">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-sm font-medium text-[#A1A1AA] sm:text-base">
                        {project.tagline}
                      </p>

                      {/* Technical Highlights Bullets */}
                      <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#D4D4D8]">
                        {project.highlights.map((bullet, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span
                              className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                                isAgentic ? 'bg-emerald-400' : 'bg-indigo-400'
                              }`}
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Stack Badges + Action Buttons */}
                    <div className="mt-6 space-y-5 border-t border-[#262626] pt-6">
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-[#262626] bg-[#0A0A0A] px-3 py-1 font-mono text-xs text-[#D4D4D8]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={project.liveUrl}
                          target={hasLiveDemo ? '_blank' : undefined}
                          rel={hasLiveDemo ? 'noopener noreferrer' : undefined}
                          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all ${
                            hasLiveDemo
                              ? 'bg-emerald-500 text-[#0A0A0A] hover:bg-emerald-400 hover:shadow-[0_0_24px_-4px_rgba(16,185,129,0.55)]'
                              : 'border border-[#262626] bg-[#18181B] text-[#D4D4D8] hover:border-[#3F3F46]'
                          }`}
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>

                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-[#262626] bg-[#0A0A0A] px-4 py-2.5 font-mono text-xs font-medium text-[#F5F5F5] transition-colors hover:border-emerald-500/45 hover:bg-[#18181B]"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>GitHub</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          className="inline-flex items-center gap-2 rounded-xl border border-indigo-500/40 bg-indigo-500/10 px-4 py-2.5 font-mono text-xs font-medium text-indigo-300 transition-all hover:border-indigo-400 hover:bg-indigo-500/20"
                        >
                          <Cpu className="h-3.5 w-3.5" />
                          <span>View Architecture</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right Architecture Snapshot Sidebar */}
                  <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#262626] bg-[#0A0A0A]/85 p-5 lg:col-span-4">
                    <div>
                      <div className="mb-3 flex items-center justify-between">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                          System Snapshot
                        </span>
                        <Layers className="h-4 w-4 text-emerald-400" />
                      </div>

                      <div className="space-y-2.5">
                        {project.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="rounded-xl border border-[#262626] bg-[#121212] p-3"
                          >
                            <div className="font-mono text-[11px] text-[#A1A1AA]">
                              {metric.label}
                            </div>
                            <div className="mt-0.5 font-mono text-xs font-semibold text-emerald-400">
                              {metric.value}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-xl border border-[#262626] bg-[#121212]/80 p-3.5">
                      <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-indigo-400">
                        System Flow
                      </div>
                      <p className="font-mono text-[11px] leading-relaxed text-[#A1A1AA]">
                        {project.architecture.summary}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Interactive Architecture / Case-Study Modal */}
      {activeProject && (
        <ArchitectureModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </SectionWrapper>
  );
}
