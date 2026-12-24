import { motion } from 'framer-motion';
import { Code2, Cpu, Database, Layers, Terminal } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';
import { SectionWrapper, SectionHeader } from './MotionPrimitives';

const iconMap = {
  Code2,
  Cpu,
  Database,
  Terminal,
  Layers,
};

export default function SkillsGrid() {
  return (
    <SectionWrapper id="skills" className="border-b border-[#262626]/70">
      <SectionHeader
        eyebrow="02 // Technical Skills"
        title="Full-stack MERN, Agentic AI & Core CS foundations."
        subtitle="Organized across languages, AI & web frameworks, DevOps tooling, databases, and core computer science."
      />

      {/* 5-Card Bento Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
        {skillCategories.map((category, index) => {
          const IconComponent = iconMap[category.icon] || Terminal;
          const isIndigo = category.accent === 'indigo';

          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className={`surface-card group p-6 transition-all duration-300 ${
                category.colSpan || 'lg:col-span-2'
              } ${
                category.id === 'core-cs' ? 'md:col-span-2 lg:col-span-2' : ''
              } ${
                isIndigo
                  ? 'hover:border-indigo-500/45 hover:shadow-glow-indigo'
                  : 'hover:border-emerald-500/45 hover:shadow-glow'
              }`}
            >
              <div className="mb-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                      isIndigo
                        ? 'border-indigo-500/30 bg-indigo-500/10 text-indigo-400'
                        : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                    }`}
                  >
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[#F5F5F5]">
                      {category.title}
                    </h3>
                    <p className="text-xs text-[#A1A1AA]">{category.subtitle}</p>
                  </div>
                </div>

                <span className="font-mono text-xs text-[#71717A]">
                  {category.skills.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`cursor-default rounded-full border border-[#262626] bg-[#0A0A0A]/90 px-3.5 py-1.5 font-mono text-xs font-medium text-[#F5F5F5] transition-all duration-200 ${
                      isIndigo
                        ? 'hover:border-indigo-400/70 hover:bg-indigo-500/10 hover:text-indigo-200 hover:shadow-[0_0_16px_-4px_rgba(99,102,241,0.5)]'
                        : 'hover:border-emerald-400/70 hover:bg-emerald-500/10 hover:text-emerald-200 hover:shadow-[0_0_16px_-4px_rgba(16,185,129,0.5)]'
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
