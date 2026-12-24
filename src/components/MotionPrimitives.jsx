import { motion, useReducedMotion } from 'framer-motion';

/**
 * Reusable section container with scroll-triggered reveal animation.
 * Respects user reduced-motion preferences.
 */
export function SectionWrapper({ id, children, className = '' }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`py-20 sm:py-24 ${className}`}
    >
      <div className="section-container">{children}</div>
    </motion.section>
  );
}

/**
 * Consistent section header with monospace eyebrow, title, and optional subtitle.
 */
export function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="mono-label mb-3">{eyebrow}</p>
      <h2 className="text-2xl font-bold tracking-tight text-[#F5F5F5] sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-[#A1A1AA]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
