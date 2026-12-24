import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 560);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          initial={{ opacity: 0, y: 14, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.94 }}
          transition={{ duration: 0.2 }}
          className="no-print fixed bottom-5 left-5 z-30 inline-flex items-center gap-2 rounded-full border border-[#262626] bg-[#121212]/90 px-3.5 py-2.5 font-mono text-xs font-medium text-[#A1A1AA] shadow-[0_8px_28px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-colors hover:border-emerald-500/45 hover:text-emerald-400"
        >
          <ArrowUp className="h-3.5 w-3.5 text-emerald-400" />
          <span className="hidden sm:inline">Back to Top</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
