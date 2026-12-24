import { motion } from 'framer-motion';
import { Briefcase, Users, Calendar, MapPin, Sparkles } from 'lucide-react';
import { experienceData } from '../data/portfolioData';
import { SectionWrapper, SectionHeader } from './MotionPrimitives';

export default function ExperienceSection() {
  return (
    <SectionWrapper id="experience" className="border-b border-[#262626]/70">
      <SectionHeader
        eyebrow="04 // Experience & Leadership"
        title="Internship experience & on-ground leadership."
        subtitle="Industry ML + MERN development alongside large-scale tech fest operations."
      />

      {/* Clean Vertical Timeline */}
      <div className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-4 before:w-px before:bg-[#262626] sm:before:left-6">
        {experienceData.map((item, idx) => {
          const isLeadership = item.type === 'Leadership';
          const Icon = isLeadership ? Users : Briefcase;

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="relative pl-12 sm:pl-16"
            >
              {/* Timeline Node */}
              <div
                className={`absolute top-6 left-0 flex h-8 w-8 items-center justify-center rounded-full border bg-[#0A0A0A] sm:left-2 ${
                  isLeadership
                    ? 'border-indigo-500/50 text-indigo-400'
                    : 'border-emerald-500/50 text-emerald-400'
                }`}
              >
                <Icon className="h-4 w-4" />
              </div>

              <div className="surface-card-hover p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-lg font-semibold text-[#F5F5F5] sm:text-xl">
                        {item.role}
                      </h3>

                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${
                          isLeadership
                            ? 'border-indigo-500/35 bg-indigo-500/10 text-indigo-300'
                            : 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300'
                        }`}
                      >
                        {isLeadership ? 'Position of Responsibility' : item.type}
                      </span>

                      {item.impactBadge && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
                          <Sparkles className="h-3 w-3" />
                          {item.impactBadge}
                        </span>
                      )}
                    </div>

                    <div className="mt-1.5 flex flex-wrap items-center gap-3 text-sm text-[#A1A1AA]">
                      <span className="font-medium text-[#D4D4D8]">
                        {item.organization}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs">
                        <MapPin className="h-3.5 w-3.5 text-[#71717A]" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#262626] bg-[#0A0A0A] px-3 py-1 font-mono text-xs text-[#A1A1AA]">
                    <Calendar className="h-3.5 w-3.5 text-emerald-400" />
                    {item.period}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#D4D4D8]">
                  {item.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-[#262626] pt-4">
                  {item.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#262626] bg-[#0A0A0A] px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
