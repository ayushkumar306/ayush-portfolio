import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import { extracurricularsData } from '../data/portfolioData';
import { SectionWrapper, SectionHeader } from './MotionPrimitives';

export default function ExtracurricularsSection() {
  return (
    <SectionWrapper id="extracurriculars" className="border-b border-[#262626]/70">
      <SectionHeader
        eyebrow="07 // Extra-Curricular Activities"
        title="Campus leadership, AI community & hackathons."
      />

      {/* Compact 3-Column Strip */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {extracurricularsData.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: idx * 0.06 }}
            className="surface-card flex flex-col justify-between p-5 transition-all duration-300 hover:border-indigo-500/45 hover:shadow-glow-indigo"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-400">
                <Trophy className="h-4 w-4" />
              </span>

              <div className="flex items-center gap-2">
                <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[11px] text-indigo-300">
                  {item.badge}
                </span>
                <span className="rounded-md border border-[#262626] bg-[#0A0A0A] px-2 py-0.5 font-mono text-xs text-emerald-400">
                  {item.meta}
                </span>
              </div>
            </div>

            <h3 className="mt-4 text-sm font-semibold leading-snug text-[#F5F5F5] sm:text-base">
              {item.title}
            </h3>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
