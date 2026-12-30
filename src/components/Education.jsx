import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import SectionHeader from './SectionHeader';

export default function Education() {
  const {
    data: { education: EDUCATION },
  } = usePortfolio();
  return (
    <section id="education" className="relative py-8 sm:py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Education"
          title="My Academic Journey"
          subtitle="Strong academic foundation grounded in consistency, analytical rigor, and computer science."
        />

        <div className="relative space-y-5">
          {/* Timeline connector on md+ */}
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-7 hidden w-px bg-gradient-to-b from-violet-400/50 via-white/12 to-blue-400/25 sm:block"
          />

          {EDUCATION.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative sm:pl-20"
            >
              {/* Node icon */}
              <div
                aria-hidden="true"
                className="absolute top-6 left-7 hidden h-11 w-11 -translate-x-1/2 items-center justify-center rounded-xl border border-violet-400/30 bg-[#0f101d] text-violet-300 sm:flex"
              >
                <GraduationCap className="h-5 w-5" />
              </div>

              <div className="glass-card glass-card-hover flex flex-col gap-4 rounded-2xl p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-medium tracking-[0.1em] text-violet-300/90 uppercase">
                      {edu.highlight}
                    </span>
                    <span className="text-[#5c5e75]">•</span>
                    <span className="text-[13px] text-[#9b9db3]">{edu.period}</span>
                  </div>
                  <h3 className="font-display text-[19px] font-semibold text-white sm:text-[20px]">
                    {edu.degree}
                  </h3>
                  <p className="text-[15px] leading-[1.68] text-[#b4b6ca] sm:text-[15.5px]">
                    {edu.institution}
                  </p>
                </div>

                {/* Score badge */}
                <div className="flex w-fit shrink-0 items-center gap-2.5 rounded-2xl border border-violet-400/25 bg-violet-500/10 px-4 py-2.5">
                  <Award className="h-4 w-4 text-violet-300" />
                  <div className="leading-tight">
                    <p className="text-[11.5px] font-medium tracking-wider text-violet-200/85 uppercase">
                      {edu.scoreLabel}
                    </p>
                    <p className="font-display text-xl font-bold text-white">
                      {edu.score}
                    </p>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
