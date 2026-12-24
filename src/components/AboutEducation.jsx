import { GraduationCap, Compass, CheckCircle2, MapPin, Calendar } from 'lucide-react';
import { aboutData } from '../data/portfolioData';
import { SectionWrapper, SectionHeader } from './MotionPrimitives';

export default function AboutEducation() {
  return (
    <SectionWrapper id="about" className="border-b border-[#262626]/70">
      <SectionHeader eyebrow={aboutData.eyebrow} title={aboutData.title} />

      <div className="grid items-start gap-8 lg:grid-cols-12">
        {/* Left Column: Career Objective */}
        <div className="space-y-6 lg:col-span-7">
          <div className="surface-card p-6 sm:p-7">
            <div className="mb-4 flex items-center gap-2">
              <Compass className="h-4 w-4 text-emerald-400" />
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Career Objective
              </h3>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-[#D4D4D8]">
              {aboutData.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 grid gap-3 border-t border-[#262626] pt-5 sm:grid-cols-3">
              {aboutData.principles.map((principle) => (
                <div
                  key={principle.title}
                  className="rounded-xl border border-[#262626] bg-[#0A0A0A]/80 p-3.5"
                >
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#F5F5F5]">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span>{principle.title}</span>
                  </div>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-[#A1A1AA]">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Elevated Education Card */}
        <div className="lg:col-span-5">
          {aboutData.education.map((edu) => (
            <div
              key={edu.degree}
              className="surface-card-hover relative overflow-hidden p-6 sm:p-7"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-indigo-500/10 blur-[60px]"
              />

              <div className="relative">
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/35 bg-indigo-500/10 text-indigo-400">
                      <GraduationCap className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs uppercase tracking-wider text-indigo-300">
                      Education
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#262626] bg-[#0A0A0A] px-2.5 py-1 font-mono text-xs text-[#A1A1AA]">
                    <Calendar className="h-3 w-3 text-emerald-400" />
                    {edu.period}
                  </span>
                </div>

                <h3 className="text-lg font-bold tracking-tight text-[#F5F5F5] sm:text-xl">
                  {edu.degree}
                </h3>

                <p className="mt-1.5 text-sm font-medium text-[#D4D4D8]">
                  {edu.institution}
                </p>

                <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#A1A1AA]">
                  <MapPin className="h-3.5 w-3.5 text-[#71717A]" />
                  <span>{edu.location}</span>
                </p>

                <div className="mt-5 flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-emerald-300">
                    Academic Standing
                  </span>
                  <span className="font-mono text-sm font-bold text-emerald-300">
                    {edu.score}
                  </span>
                </div>

                {edu.highlights && edu.highlights.length > 0 && (
                  <ul className="mt-5 space-y-2.5 border-t border-[#262626] pt-4 text-xs leading-relaxed text-[#A1A1AA]">
                    {edu.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
