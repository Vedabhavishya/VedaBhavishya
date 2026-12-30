import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import SectionHeader from './SectionHeader';

export default function Experience() {
  const {
    data: { experiences: EXPERIENCES },
  } = usePortfolio();
  return (
    <section id="experience" className="relative py-8 sm:py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Experience"
          title="My Professional Journey"
          subtitle="Hands-on internships across full-stack web development, AI/ML workflows, and Java engineering."
        />

        <div className="relative">
          {/* Vertical timeline spine */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-5 w-px bg-gradient-to-b from-violet-400/50 via-white/12 to-blue-400/30 sm:left-7"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.52,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative pl-14 sm:pl-20"
              >
                {/* Timeline marker node */}
                <div
                  aria-hidden="true"
                  className="absolute top-6 left-5 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-xl border border-violet-400/35 bg-[#0f101d] font-display text-xs font-bold tracking-wider text-violet-200 shadow-[0_0_24px_-6px_rgba(139,92,246,0.6)] sm:left-7 sm:h-12 sm:w-12 sm:text-sm"
                >
                  {exp.orgInitials}
                </div>

                {/* Card */}
                <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full border border-violet-400/20 bg-violet-500/10 px-2.5 py-0.5 text-xs font-medium text-violet-200">
                          <Briefcase className="h-3 w-3" />
                          {exp.type}
                        </span>
                        <span className="text-[15px] font-medium text-blue-300/95">
                          {exp.organization}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-[19px] font-semibold tracking-tight text-white sm:text-[20px]">
                        {exp.position}
                      </h3>
                    </div>

                    <span
                      className={`inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-[12.5px] font-medium ${
                        exp.durationIsPlaceholder
                          ? 'border-dashed border-white/15 bg-white/[0.02] text-[#8e90a6]'
                          : 'border-white/10 bg-white/[0.04] text-[#c8c9d8]'
                      }`}
                    >
                      <Calendar className="h-3.5 w-3.5 text-violet-300/80" />
                      {exp.duration}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2 text-[15px] leading-[1.68] text-[#b4b6ca] sm:text-[15.5px]">
                    {exp.responsibilities.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400/80" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.technologies?.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.07] pt-4">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-[13px] font-medium text-[#d4d5e3] sm:text-[13.5px]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
