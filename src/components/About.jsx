import { motion } from 'framer-motion';
import { BookOpen, Layers, Lightbulb, Rocket } from 'lucide-react';
import {
  getAutoSnapshotStats,
  isAutoStatLabel,
  usePortfolio,
} from '../context/PortfolioContext';
import SectionHeader from './SectionHeader';

const ICON_MAP = {
  Lightbulb,
  BookOpen,
  Layers,
  Rocket,
};

export default function About() {
  const { data } = usePortfolio();
  const { about: ABOUT } = data;
  const autoStats = getAutoSnapshotStats(data);
  const customStats = (ABOUT.snapshotStats || []).filter(
    (stat) => !isAutoStatLabel(stat.label)
  );
  const snapshotStats = [...autoStats, ...customStats];
  return (
    <section id="about" className="relative py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title={ABOUT.heading}
          subtitle={ABOUT.subtitle}
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Narrative bio + concise factual snapshot */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-8">
              <div className="space-y-4 text-[16.5px] leading-[1.78] text-[#bec0d4] sm:text-[17.5px]">
                {ABOUT.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Factual snapshot bar grounded strictly in supplied data */}
              <div className="mt-8 grid grid-cols-2 gap-3 border-t border-white/[0.08] pt-6 sm:grid-cols-4">
                {snapshotStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-3 text-center"
                  >
                    <p className="font-display text-2xl font-bold tracking-tight text-gradient-accent">
                      {stat.value}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-[#9e9fb6] sm:text-[13px]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right column: Four highlight cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {ABOUT.highlights.map((item, idx) => {
              const Icon = ICON_MAP[item.icon] || Lightbulb;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="glass-card glass-card-hover group flex items-start gap-4 rounded-2xl p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300 transition-colors duration-200 group-hover:border-violet-300/45 group-hover:bg-violet-500/18 group-hover:text-violet-100">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-[17px] font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[15px] leading-[1.68] text-[#b4b6ca] sm:text-[15.5px]">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
