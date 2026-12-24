import { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { useFocusTrap } from '../hooks/useFocusTrap';

export default function ResumeModal({ isOpen, onClose }) {
  const modalRef = useRef(null);

  useFocusTrap(isOpen, modalRef, onClose);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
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

          {/* Modal Card */}
          <motion.div
            ref={modalRef}
            tabIndex={-1}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#262626] bg-[#121212] shadow-2xl outline-none"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#262626] bg-[#0A0A0A]/90 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/35 bg-emerald-500/10 text-emerald-400">
                  <FileText className="h-4 w-4" />
                </span>
                <div>
                  <h2
                    id="resume-modal-title"
                    className="text-sm font-semibold text-[#F5F5F5] sm:text-base"
                  >
                    {personalInfo.name} — Resume
                  </h2>
                  <p className="font-mono text-[11px] text-[#A1A1AA]">
                    {personalInfo.resumeFileName}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#262626] bg-[#121212] px-3 py-2 font-mono text-xs text-[#F5F5F5] transition-colors hover:border-indigo-500/45 hover:text-indigo-300"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Open in New Tab</span>
                </a>

                <a
                  href={personalInfo.resumeUrl}
                  download={personalInfo.resumeFileName}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 font-mono text-xs font-semibold text-[#0A0A0A] transition-all hover:bg-emerald-400"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PDF</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#262626] bg-[#121212] text-[#A1A1AA] transition-colors hover:border-emerald-500/50 hover:text-[#F5F5F5]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Embedded PDF Viewer */}
            <div className="relative flex-1 bg-[#0A0A0A]">
              <iframe
                src={`${personalInfo.resumeUrl}#view=FitH`}
                title="Ayush Kumar Resume Preview"
                className="h-full w-full border-0"
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
