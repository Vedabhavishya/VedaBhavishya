import { motion } from 'framer-motion';

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}) {
  const alignment =
    align === 'left' ? 'text-left items-start' : 'text-center items-center mx-auto';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-8 flex max-w-2xl flex-col gap-2.5 sm:mb-9 ${alignment}`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-3.5 py-1 font-sans text-xs font-medium tracking-[0.14em] text-violet-200 uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base leading-relaxed text-[#abacc2] sm:text-[17.5px]">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
