import { motion } from 'motion/react';

export function GlassCard({
  children,
  className = '',
  hover = true,
  delay = 0,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={hover ? { y: -4 } : undefined}
      className={`relative rounded-2xl border border-white/10 bg-slate-900/55 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.35)] transition-colors duration-300 hover:border-cyan-400/30 ${className}`}
    >
      {children}
    </motion.div>
  );
}
