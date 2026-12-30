import { motion } from 'framer-motion';
import { Award, Calendar, ExternalLink } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import SectionHeader from './SectionHeader';

export default function Certifications() {
  const {
    data: { certifications: CERTIFICATIONS },
  } = usePortfolio();
  return (
    <section id="certifications" className="relative py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Credentials"
          title="Certifications & Learning"
          subtitle="Continuous skill building through coursework, internships, and data analytics training."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => {
            const hasLink = Boolean(cert.certificateUrl);
            return (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.48,
                  delay: (idx % 3) * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className="glass-card glass-card-hover group flex h-full flex-col rounded-2xl p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-violet-400/25 bg-gradient-to-br from-violet-500/20 to-blue-500/12 font-display text-sm font-bold tracking-wider text-violet-100">
                    {cert.issuerShort}
                  </div>
                  <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-0.5 text-xs font-medium text-[#c8c9d8]">
                    {cert.category}
                  </span>
                </div>

                <div className="mt-5 flex-1">
                  <h3 className="font-display text-[19px] font-semibold leading-snug text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-1.5 flex items-center gap-1.5 text-[15px] font-medium text-blue-300/95">
                    <Award className="h-4 w-4 shrink-0" />
                    {cert.issuer}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
                  <span
                    className={`inline-flex items-center gap-1.5 text-[13px] ${
                      cert.dateIsPlaceholder ? 'text-[#888aa1]' : 'text-[#c0c1d4]'
                    }`}
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    {cert.date}
                  </span>

                  {hasLink ? (
                    <a
                      href={cert.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-violet-300 transition-colors hover:text-violet-100"
                    >
                      View Certificate
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span
                      title="Add certificate link in src/data/portfolio.js"
                      className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-full border border-dashed border-white/15 px-2.5 py-1 text-[11px] font-medium text-[#7e8096]"
                    >
                      Link Pending
                    </span>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
