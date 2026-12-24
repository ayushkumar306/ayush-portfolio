import { motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Eye,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import {
  aboutData,
  certificationsData,
  certificationsDriveUrl,
  experienceData,
  extracurricularsData,
  personalInfo,
  projectsData,
  skillCategories,
} from '../data/portfolioData';

export default function RecruiterQuickView({
  onOpenResume,
  onCopyEmail,
  onSwitchToFull,
}) {
  const edu = aboutData.education[0];

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      aria-label="60-Second Recruiter Summary"
      className="section-container py-10 sm:py-14"
    >
      {/* Top Executive Summary Banner */}
      <div className="surface-card p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#262626] pb-6 lg:flex-row lg:items-center">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-0.5 font-mono text-[11px] text-emerald-300">
                <Sparkles className="h-3 w-3" />
                60-Second Recruiter View
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-xs text-[#A1A1AA]">
                <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                {personalInfo.location}
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-[#F5F5F5] sm:text-3xl">
              {personalInfo.name} —{' '}
              <span className="text-emerald-400">{personalInfo.role}</span>
            </h1>

            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#D4D4D8]">
              {aboutData.paragraphs[0]} {aboutData.paragraphs[1]}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-2.5">
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-500/40 bg-indigo-500/10 px-4 py-2.5 font-mono text-xs font-medium text-indigo-300 transition-colors hover:bg-indigo-500/20"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Preview Resume</span>
            </button>

            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download={personalInfo.resumeFileName}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 font-mono text-xs font-semibold text-[#0A0A0A] transition-colors hover:bg-emerald-400"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={onSwitchToFull}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#262626] bg-[#0A0A0A] px-3.5 py-2.5 font-mono text-xs text-[#A1A1AA] transition-colors hover:border-[#3F3F46] hover:text-[#F5F5F5]"
            >
              Full Showcase →
            </button>
          </div>
        </div>

        {/* Direct Contact Strip */}
        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center gap-2 rounded-lg border border-[#262626] bg-[#0A0A0A] px-3 py-1.5 font-mono text-xs text-[#F5F5F5] hover:border-emerald-500/45"
          >
            <Mail className="h-3.5 w-3.5 text-emerald-400" />
            <span>{personalInfo.email}</span>
          </a>

          <button
            type="button"
            onClick={onCopyEmail}
            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-3 py-1.5 font-mono text-xs text-emerald-300 hover:bg-emerald-500/20"
          >
            <Copy className="h-3 w-3" />
            <span>Copy Email</span>
          </button>

          <a
            href={`tel:${personalInfo.phone}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#262626] bg-[#0A0A0A] px-3 py-1.5 font-mono text-xs text-[#F5F5F5] hover:border-indigo-500/45"
          >
            <Phone className="h-3.5 w-3.5 text-indigo-400" />
            <span>{personalInfo.phone}</span>
          </a>

          {personalInfo.socials
            .filter((s) => s.label !== 'Email')
            .map((s) => {
              const Icon =
                s.label === 'GitHub'
                  ? Github
                  : s.label === 'LinkedIn'
                  ? Linkedin
                  : Code2;
              return (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#262626] bg-[#0A0A0A] px-3 py-1.5 font-mono text-xs text-[#A1A1AA] hover:border-emerald-500/45 hover:text-[#F5F5F5]"
                >
                  <Icon className="h-3.5 w-3.5 text-emerald-400" />
                  <span>{s.label}</span>
                </a>
              );
            })}
        </div>
      </div>

      {/* Main Two-Column Executive Grid */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Left: Projects & Experience */}
        <div className="space-y-6 lg:col-span-7">
          {/* Projects */}
          <div className="surface-card p-6">
            <h2 className="mono-label mb-4">Featured Projects</h2>
            <div className="space-y-5">
              {projectsData.map((project) => {
                const hasLive = project.liveUrl && project.liveUrl !== '#';
                return (
                  <div
                    key={project.id}
                    className="rounded-xl border border-[#262626] bg-[#0A0A0A]/80 p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-base font-semibold text-[#F5F5F5]">
                          {project.title}
                        </h3>
                        <p className="font-mono text-[11px] text-emerald-400">
                          {project.category} · {project.year}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-md border border-[#262626] px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA] hover:text-[#F5F5F5]"
                        >
                          <Github className="h-3 w-3" />
                          <span>GitHub</span>
                        </a>
                        {hasLive && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-md border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-300"
                          >
                            <span>Live</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </div>

                    <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#D4D4D8]">
                      {project.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Experience & Leadership */}
          <div className="surface-card p-6">
            <h2 className="mono-label mb-4 flex items-center gap-2">
              <Briefcase className="h-3.5 w-3.5" />
              <span>Experience &amp; Leadership</span>
            </h2>
            <div className="space-y-4">
              {experienceData.map((exp) => (
                <div
                  key={exp.id}
                  className="rounded-xl border border-[#262626] bg-[#0A0A0A]/80 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-semibold text-[#F5F5F5]">
                        {exp.role}
                      </h3>
                      <p className="text-xs text-[#A1A1AA]">
                        {exp.organization} · {exp.location}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] text-emerald-400">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#D4D4D8]">
                    {exp.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Education, Skills, Certifications, Extra-Curriculars */}
        <div className="space-y-6 lg:col-span-5">
          {/* Education */}
          <div className="surface-card p-6">
            <h2 className="mono-label mb-3 flex items-center gap-2">
              <GraduationCap className="h-3.5 w-3.5" />
              <span>Education</span>
            </h2>
            <h3 className="text-base font-semibold text-[#F5F5F5]">
              {edu.degree}
            </h3>
            <p className="mt-1 text-xs text-[#A1A1AA]">
              {edu.institution} · {edu.location}
            </p>
            <div className="mt-3 flex items-center justify-between rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 font-mono text-xs text-emerald-300">
              <span>{edu.period}</span>
              <span className="font-bold">{edu.score}</span>
            </div>
          </div>

          {/* Top Skills */}
          <div className="surface-card p-6">
            <h2 className="mono-label mb-3">Technical Skills</h2>
            <div className="space-y-3">
              {skillCategories.map((cat) => (
                <div key={cat.id}>
                  <div className="mb-1 font-mono text-[11px] text-[#A1A1AA]">
                    {cat.title}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.skills.map((s) => (
                      <span
                        key={s}
                        className="rounded-md border border-[#262626] bg-[#0A0A0A] px-2 py-0.5 font-mono text-[11px] text-[#F5F5F5]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications & Extra-Curriculars */}
          <div className="surface-card p-6">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h2 className="mono-label flex items-center gap-2">
                <Award className="h-3.5 w-3.5" />
                <span>Certifications ({certificationsData.length})</span>
              </h2>
              <a
                href={certificationsDriveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-400 hover:underline"
              >
                <span>View All</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            <ul className="space-y-2 text-xs">
              {certificationsData.map((cert) => (
                <li
                  key={cert.id}
                  className="flex items-start justify-between gap-2 border-b border-[#262626]/70 pb-2 last:border-0 last:pb-0"
                >
                  <div>
                    <div className="font-medium text-[#F5F5F5]">{cert.title}</div>
                    <div className="font-mono text-[10px] text-[#A1A1AA]">
                      {cert.issuer}
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] text-emerald-400">
                    {cert.date}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 border-t border-[#262626] pt-3">
              <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-indigo-400">
                Extra-Curriculars
              </div>
              <ul className="space-y-1.5 text-xs text-[#D4D4D8]">
                {extracurricularsData.map((item) => (
                  <li key={item.id} className="flex items-center justify-between gap-2">
                    <span>{item.title}</span>
                    <span className="font-mono text-[10px] text-[#A1A1AA]">
                      {item.meta}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
