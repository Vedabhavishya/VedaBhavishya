import { motion } from 'framer-motion';

export default function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#08080d]"
    >
      {/* Subtle top-center architectural grid */}
      <div className="bg-subtle-grid absolute inset-0 opacity-80" />

      {/* Restrained violet glow (top left) */}
      <motion.div
        initial={{ opacity: 0.35 }}
        animate={{
          opacity: [0.28, 0.4, 0.28],
          scale: [1, 1.06, 1],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-40 -left-32 h-[520px] w-[520px] rounded-full bg-violet-700/20 blur-[120px]"
      />

      {/* Soft cool blue-lavender glow (top right) */}
      <motion.div
        initial={{ opacity: 0.25 }}
        animate={{
          opacity: [0.2, 0.32, 0.2],
          scale: [1, 1.08, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute top-24 -right-40 h-[480px] w-[480px] rounded-full bg-blue-500/12 blur-[130px]"
      />

      {/* Deep subtle bottom anchor glow */}
      <div className="absolute bottom-[-180px] left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-violet-900/15 blur-[140px]" />

      {/* Subtle radial vignette for editorial depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_20%,rgba(8,8,13,0.72)_100%)]" />
    </div>
  );
}
