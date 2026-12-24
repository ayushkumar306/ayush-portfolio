import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUp,
  Check,
  Code2,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { contactData, navLinks, personalInfo } from '../data/portfolioData';
import { SectionWrapper } from './MotionPrimitives';

const socialIconMap = {
  Github,
  Linkedin,
  Code2,
};

export default function ContactFooter() {
  const [toastMessage, setToastMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const externalSocials = personalInfo.socials.filter(
    (s) => s.label === 'LinkedIn' || s.label === 'GitHub' || s.label === 'LeetCode'
  );

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 2500);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopiedEmail(true);
      showToast('Email copied to clipboard');
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = `mailto:${personalInfo.email}`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${formState.name || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `${formState.message}\n\nFrom: ${formState.name} (${formState.email})`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <>
      <SectionWrapper id="contact">
        <div className="surface-card relative overflow-hidden p-6 sm:p-10">
          {/* Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-emerald-500/10 blur-[90px]"
          />

          <div className="relative grid gap-10 lg:grid-cols-12">
            {/* Left Direct Call-to-Action & Contacts */}
            <div className="space-y-6 lg:col-span-6">
              <div>
                <p className="mono-label mb-3">{contactData.eyebrow}</p>
                <h2 className="text-2xl font-bold tracking-tight text-[#F5F5F5] sm:text-3xl lg:text-4xl">
                  {contactData.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                  {contactData.description}
                </p>
              </div>

              {/* Clickable Email + One-Click Copy Email Button */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#262626] bg-[#0A0A0A] p-4 transition-colors hover:border-emerald-500/35">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-mono text-[11px] uppercase tracking-wider text-[#71717A]">
                        Email
                      </span>
                      <a
                        href={`mailto:${personalInfo.email}`}
                        className="block truncate font-mono text-sm font-medium text-[#F5F5F5] transition-colors hover:text-emerald-400"
                      >
                        {personalInfo.email}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2 font-mono text-xs font-medium text-emerald-300 transition-all hover:border-emerald-400 hover:bg-emerald-500/20"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Clickable Phone Link */}
                <a
                  href={`tel:${personalInfo.phone}`}
                  className="flex items-center gap-3 rounded-xl border border-[#262626] bg-[#0A0A0A] p-4 transition-colors hover:border-indigo-500/40"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-indigo-500/30 bg-indigo-500/10 text-indigo-400">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-[#71717A]">
                      Phone
                    </span>
                    <span className="font-mono text-sm font-medium text-[#F5F5F5]">
                      {personalInfo.phone}
                    </span>
                  </div>
                </a>
              </div>

              {/* Social Links: LinkedIn, GitHub, LeetCode */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {externalSocials.map((social) => {
                  const Icon = socialIconMap[social.icon] || Code2;
                  return (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 rounded-xl border border-[#262626] bg-[#0A0A0A]/80 p-3.5 transition-all hover:border-emerald-500/45 hover:bg-[#18181B]"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-emerald-400" />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[#F5F5F5]">
                          {social.label}
                        </div>
                        <div className="truncate font-mono text-[11px] text-[#A1A1AA]">
                          {social.handle}
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>

              <p className="font-mono text-xs text-[#71717A]">
                // {contactData.responseSla}
              </p>
            </div>

            {/* Right Quick Message Form */}
            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-2xl border border-[#262626] bg-[#0A0A0A]/85 p-5 sm:p-6 lg:col-span-6"
            >
              <div className="flex items-center justify-between border-b border-[#262626] pb-3">
                <span className="text-sm font-semibold text-[#F5F5F5]">
                  Send a Direct Message
                </span>
                <span className="font-mono text-[11px] text-emerald-400">
                  mailto://ready
                </span>
              </div>

              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-xs text-[#A1A1AA]"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Jane Doe"
                  className="w-full rounded-xl border border-[#262626] bg-[#121212] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder-[#52525B] outline-none transition-colors focus:border-emerald-500/60"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-xs text-[#A1A1AA]"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="jane@company.com"
                  className="w-full rounded-xl border border-[#262626] bg-[#121212] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder-[#52525B] outline-none transition-colors focus:border-emerald-500/60"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs text-[#A1A1AA]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder="Tell me about the role, project, or collaboration..."
                  className="w-full resize-none rounded-xl border border-[#262626] bg-[#121212] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder-[#52525B] outline-none transition-colors focus:border-emerald-500/60"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-[#0A0A0A] transition-all hover:bg-emerald-400 hover:shadow-[0_0_24px_-4px_rgba(16,185,129,0.55)]"
              >
                <Send className="h-4 w-4" />
                <span>
                  {submitted ? 'Opening your email client...' : 'Send Message'}
                </span>
              </button>
            </form>
          </div>
        </div>
      </SectionWrapper>

      {/* Toast Notification for Copy Email */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed right-6 bottom-6 z-50 flex items-center gap-2.5 rounded-xl border border-emerald-500/45 bg-[#121212]/95 px-4 py-3 font-mono text-xs text-emerald-300 shadow-[0_8px_30px_rgba(0,0,0,0.6)] backdrop-blur-xl"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
              <Check className="h-3.5 w-3.5" />
            </span>
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Clean Footer */}
      <footer className="border-t border-[#262626] py-8">
        <div className="section-container flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-center font-mono text-xs text-[#A1A1AA] sm:text-left">
            {contactData.footerNote}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            {navLinks.slice(0, 4).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs text-[#A1A1AA] transition-colors hover:text-[#F5F5F5]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#"
              aria-label="Back to top"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#262626] bg-[#121212] text-[#A1A1AA] transition-colors hover:border-emerald-500/40 hover:text-emerald-400"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
