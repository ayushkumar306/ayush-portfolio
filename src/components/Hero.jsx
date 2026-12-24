import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Terminal,
} from 'lucide-react';
import { heroData, personalInfo } from '../data/portfolioData';

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: prefersReducedMotion ? 0 : 0.08 },
    },
  };

  const itemVariants = {
    hidden: prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const { jsonProfile } = heroData.terminalSnippet;

  const quickSocials = [
    {
      label: 'GitHub',
      href: personalInfo.socials.find((s) => s.label === 'GitHub')?.url,
      icon: Github,
      external: true,
    },
    {
      label: 'LinkedIn',
      href: personalInfo.socials.find((s) => s.label === 'LinkedIn')?.url,
      icon: Linkedin,
      external: true,
    },
    {
      label: 'LeetCode',
      href: personalInfo.socials.find((s) => s.label === 'LeetCode')?.url,
      icon: Code2,
      external: true,
    },
    {
      label: 'Email',
      href: `mailto:${personalInfo.email}`,
      icon: Mail,
      external: false,
    },
    {
      label: 'Phone',
      href: `tel:${personalInfo.phone}`,
      icon: Phone,
      external: false,
    },
  ];

  return (
    <section className="relative overflow-hidden border-b border-[#262626]/70 pt-14 pb-20 sm:pt-20 sm:pb-28">
      {/* Subtle Grid & Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern bg-grid opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-10 h-64 w-64 rounded-full bg-indigo-500/10 blur-[110px]"
      />

      <div className="section-container relative">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid items-center gap-12 lg:grid-cols-12"
        >
          {/* Left Column: Core Pitch */}
          <div className="lg:col-span-7">
            <motion.div
              variants={itemVariants}
              className="mb-6 flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {heroData.statusBadge}
              </span>

              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A1A1AA]">
                <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                {personalInfo.location}
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl font-extrabold tracking-tight text-[#F5F5F5] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]"
            >
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">
                Ayush Kumar.
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
            >
              {personalInfo.subheadline}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-[#0A0A0A] transition-all hover:bg-emerald-400 hover:shadow-[0_0_30px_-4px_rgba(16,185,129,0.55)]"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download={personalInfo.resumeFileName}
                className="inline-flex items-center gap-2 rounded-xl border border-[#262626] bg-[#121212] px-5 py-3 text-sm font-medium text-[#F5F5F5] transition-all hover:border-emerald-500/40 hover:bg-[#18181B] hover:shadow-[0_0_24px_-8px_rgba(16,185,129,0.35)]"
              >
                <Download className="h-4 w-4 text-emerald-400" />
                <span>Download Resume</span>
              </a>
            </motion.div>

            {/* Social Icon Row: GitHub, LinkedIn, LeetCode, Email, Phone */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap items-center gap-2.5"
            >
              {quickSocials.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    aria-label={item.label}
                    title={item.label}
                    className="group inline-flex items-center gap-2 rounded-xl border border-[#262626] bg-[#121212]/90 px-3 py-2 text-xs font-medium text-[#A1A1AA] transition-all hover:border-emerald-500/45 hover:bg-[#18181B] hover:text-[#F5F5F5] hover:shadow-[0_0_20px_-6px_rgba(16,185,129,0.35)]"
                  >
                    <Icon className="h-4 w-4 text-emerald-400 transition-transform group-hover:scale-110" />
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </motion.div>
          </div>

          {/* Right Column: Terminal / JSON Profile Card */}
          <motion.div variants={itemVariants} className="lg:col-span-5">
            <div className="glass-panel relative overflow-hidden rounded-2xl p-5 shadow-2xl">
              {/* Top Window Bar */}
              <div className="mb-4 flex items-center justify-between border-b border-[#262626] pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/75" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#A1A1AA]">
                  <Terminal className="h-3 w-3 text-emerald-400" />
                  {heroData.terminalSnippet.fileName}
                </span>
              </div>

              {/* Command Prompt */}
              <div className="mb-3 flex items-center gap-2 font-mono text-xs text-[#F5F5F5]">
                <span className="text-emerald-400">$</span>
                <span>{heroData.terminalSnippet.command}</span>
              </div>

              {/* Syntax-Styled JSON Profile Snippet */}
              <pre className="overflow-x-auto rounded-xl border border-[#262626] bg-[#0A0A0A]/90 p-4 font-mono text-xs leading-relaxed">
                <code>
                  <span className="text-[#71717A]">{'{'}</span>
                  {'\n'}
                  {'  '}
                  <span className="text-indigo-400">&quot;name&quot;</span>
                  <span className="text-[#71717A]">: </span>
                  <span className="text-emerald-300">&quot;{jsonProfile.name}&quot;</span>
                  <span className="text-[#71717A]">,</span>
                  {'\n'}
                  {'  '}
                  <span className="text-indigo-400">&quot;cgpa&quot;</span>
                  <span className="text-[#71717A]">: </span>
                  <span className="text-amber-300">{jsonProfile.cgpa}</span>
                  <span className="text-[#71717A]">,</span>
                  {'\n'}
                  {'  '}
                  <span className="text-indigo-400">&quot;core&quot;</span>
                  <span className="text-[#71717A]">: </span>
                  <span className="text-emerald-300">&quot;{jsonProfile.core}&quot;</span>
                  <span className="text-[#71717A]">,</span>
                  {'\n'}
                  {'  '}
                  <span className="text-indigo-400">&quot;focus&quot;</span>
                  <span className="text-[#71717A]">: </span>
                  <span className="text-emerald-300">&quot;{jsonProfile.focus}&quot;</span>
                  <span className="text-[#71717A]">,</span>
                  {'\n'}
                  {'  '}
                  <span className="text-indigo-400">&quot;university&quot;</span>
                  <span className="text-[#71717A]">: </span>
                  <span className="text-[#D4D4D8]">&quot;{jsonProfile.university}&quot;</span>
                  <span className="text-[#71717A]">,</span>
                  {'\n'}
                  {'  '}
                  <span className="text-indigo-400">&quot;stack&quot;</span>
                  <span className="text-[#71717A]">: [</span>
                  <span className="text-emerald-300">
                    {jsonProfile.stack.map((item) => `"${item}"`).join(', ')}
                  </span>
                  <span className="text-[#71717A]">]</span>
                  {'\n'}
                  <span className="text-[#71717A]">{'}'}</span>
                </code>
              </pre>

              {/* Quick Stat Highlights */}
              <div className="mt-4 grid grid-cols-3 gap-2.5">
                <div className="rounded-xl border border-[#262626] bg-[#0A0A0A]/75 p-3">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                    CGPA
                  </div>
                  <div className="mt-0.5 font-mono text-sm font-semibold text-emerald-400">
                    8.14
                  </div>
                </div>
                <div className="rounded-xl border border-[#262626] bg-[#0A0A0A]/75 p-3">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                    Core
                  </div>
                  <div className="mt-0.5 font-mono text-xs font-semibold text-[#F5F5F5]">
                    MERN + AI
                  </div>
                </div>
                <div className="rounded-xl border border-[#262626] bg-[#0A0A0A]/75 p-3">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                    Focus
                  </div>
                  <div className="mt-0.5 font-mono text-xs font-semibold text-indigo-300">
                    Scalable
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
