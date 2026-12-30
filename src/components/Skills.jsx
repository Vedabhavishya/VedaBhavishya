import { motion } from 'framer-motion';
import {
  BarChart3,
  Brain,
  Code2,
  Cpu,
  Database,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import SectionHeader from './SectionHeader';

const ICON_MAP = {
  Code2,
  Layout,
  Server,
  Database,
  Brain,
  BarChart3,
  Cpu,
  Wrench,
};

const ACCENT_STYLES = {
  violet: {
    iconWrap: 'border-violet-400/25 bg-violet-500/12 text-violet-300',
    tagHover: 'hover:border-violet-400/35 hover:text-violet-100',
    topBar: 'from-violet-500/60 via-violet-400/20 to-transparent',
  },
  lavender: {
    iconWrap: 'border-purple-300/25 bg-purple-400/10 text-purple-200',
    tagHover: 'hover:border-purple-300/35 hover:text-purple-100',
    topBar: 'from-purple-300/55 via-violet-400/20 to-transparent',
  },
  blue: {
    iconWrap: 'border-blue-400/25 bg-blue-500/10 text-blue-300',
    tagHover: 'hover:border-blue-400/35 hover:text-blue-100',
    topBar: 'from-blue-400/55 via-indigo-400/20 to-transparent',
  },
};

export default function Skills() {
  const {
    data: { skills: SKILL_CATEGORIES },
  } = usePortfolio();
  return (
    <section id="skills" className="relative py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Capabilities"
          title="My Technical Toolkit"
          subtitle="Spanning software engineering, full-stack web development, artificial intelligence, machine learning, and data analytics."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = ICON_MAP[category.icon] || Code2;
            const accent = ACCENT_STYLES[category.accent] || ACCENT_STYLES.violet;

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.48,
                  delay: (idx % 4) * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className="glass-card glass-card-hover group relative flex h-full flex-col overflow-hidden rounded-2xl p-6"
              >
                {/* Delicate top accent hairline */}
                <div
                  aria-hidden="true"
                  className={`absolute top-0 right-0 left-0 h-[2px] bg-gradient-to-r ${accent.topBar} opacity-70 transition-opacity duration-300 group-hover:opacity-100`}
                />

                <div className="mb-4 flex items-center gap-3">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${accent.iconWrap}`}
                  >
                    <Icon className="h-[19px] w-[19px]" />
                  </span>
                  <h3 className="font-display text-[17px] leading-snug font-semibold text-white">
                    {category.title}
                  </h3>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className={`rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-[13px] font-medium text-[#d4d5e3] transition-colors duration-200 sm:text-[13.5px] ${accent.tagHover}`}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
