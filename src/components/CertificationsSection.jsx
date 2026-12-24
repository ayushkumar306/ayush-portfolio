import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import { certificationsData, certificationsDriveUrl } from '../data/portfolioData';
import { SectionWrapper, SectionHeader } from './MotionPrimitives';

export default function CertificationsSection() {
  return (
    <SectionWrapper id="certifications" className="border-b border-[#262626]/70">
      <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeader
          eyebrow="06 // Certifications"
          title="Verified credentials & specialized training."
          subtitle="Completed programs in Cloud Engineering, Generative AI & LLMs, Machine Learning, and OOP."
        />

        <div className="pb-2 sm:pb-12">
          <a
            href={certificationsDriveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 font-mono text-xs font-medium text-emerald-300 transition-all hover:border-emerald-400 hover:bg-emerald-500/20 hover:shadow-[0_0_24px_-6px_rgba(16,185,129,0.5)]"
          >
            <Award className="h-4 w-4" />
            <span>View All Certificates</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* 3-Column Responsive Certifications Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certificationsData.map((cert, index) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="surface-card-hover flex flex-col justify-between p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full border border-indigo-500/35 bg-indigo-500/10 px-3 py-1 font-mono text-[11px] font-medium text-indigo-300">
                  {cert.issuer}
                </span>
                <Award className="h-4 w-4 shrink-0 text-emerald-400" />
              </div>

              <h3 className="mt-4 text-base font-semibold leading-snug text-[#F5F5F5]">
                {cert.title}
              </h3>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#262626] pt-3.5 font-mono text-xs text-[#A1A1AA]">
              <span>Issued</span>
              <span className="text-emerald-400">{cert.date}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
