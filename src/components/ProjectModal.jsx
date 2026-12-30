import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Github,
  Layers,
  Sparkles,
  Target,
  UserCheck,
  X,
} from 'lucide-react';

function DetailBlock({ icon: Icon, title, children }) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
      <div className="mb-2.5 flex items-center gap-2 text-violet-200">
        <Icon className="h-4 w-4 text-violet-300" />
        <h4 className="font-display text-[15.5px] font-semibold tracking-wide text-white">
          {title}
        </h4>
      </div>
      <div className="text-[15px] leading-[1.68] text-[#b4b6ca] sm:text-[15.5px]">{children}</div>
    </div>
  );
}

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/78 backdrop-blur-md"
          />

          {/* Modal Sheet */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/12 bg-[#0d0e18] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.9)]"
          >
            {/* Header Bar */}
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-5 py-4 sm:px-7 sm:py-5">
              <div>
                <div className="mb-1.5 flex flex-wrap gap-1.5">
                  {project.categories.map((cat) => (
                    <span
                      key={cat}
                      className="rounded-full border border-violet-400/25 bg-violet-500/12 px-2.5 py-0.5 text-[11px] font-medium text-violet-200"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
                <h3
                  id="project-modal-title"
                  className="font-display text-lg font-semibold leading-snug text-white sm:text-2xl"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#b4b5c9] transition-colors hover:border-violet-400/45 hover:bg-violet-500/12 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-6 sm:px-7">
              {/* 8. Project Screenshots — only rendered when real screenshot images are provided */}
              {project.screenshots?.some((shot) => Boolean(shot.src || project.image)) && (
                <div className="space-y-4">
                  {project.screenshots
                    .filter((shot) => Boolean(shot.src || project.image))
                    .map((shot, idx) => (
                      <figure
                        key={idx}
                        className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#08080f]"
                      >
                        <div className="aspect-[16/9] w-full">
                          <img
                            src={shot.src || project.image}
                            alt={shot.caption || project.title}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        {shot.caption && (
                          <figcaption className="border-t border-white/[0.06] px-4 py-2 text-xs text-[#8f91a8]">
                            {shot.caption}
                          </figcaption>
                        )}
                      </figure>
                    ))}
                </div>
              )}

              {/* 1. Overview */}
              <DetailBlock icon={Sparkles} title="Project Overview">
                <p>{project.overview}</p>
              </DetailBlock>

              {/* 2 & 3. Problem Statement + Proposed Solution */}
              <div className="grid gap-4 md:grid-cols-2">
                <DetailBlock icon={Target} title="Problem Statement">
                  <p>{project.problemStatement}</p>
                </DetailBlock>
                <DetailBlock icon={Layers} title="Proposed Solution">
                  <p>{project.proposedSolution}</p>
                </DetailBlock>
              </div>

              {/* 4. Key Features */}
              <DetailBlock icon={CheckCircle2} title="Key Features">
                <ul className="space-y-2">
                  {project.keyFeatures.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </DetailBlock>

              {/* 5. Technologies Used */}
              <DetailBlock icon={Cpu} title="Technologies Used">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-violet-400/20 bg-violet-500/10 px-3 py-1 text-[13px] font-medium text-violet-100"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </DetailBlock>

              {/* 6 & 7. Contributions + Challenges */}
              <div className="grid gap-4 md:grid-cols-2">
                <DetailBlock icon={UserCheck} title="My Contributions">
                  <ul className="space-y-2">
                    {project.contributions.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </DetailBlock>

                <DetailBlock icon={AlertTriangle} title="Challenges Faced">
                  <ul className="space-y-2">
                    {project.challenges.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-300" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </DetailBlock>
              </div>
            </div>

            {/* Footer: 9. GitHub Repository & 10. Live Demo */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-[#090a12] px-5 py-4 sm:px-7">
              <div className="flex flex-wrap items-center gap-2.5">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-violet-400/50 hover:bg-violet-500/15"
                  >
                    <Github className="h-4 w-4" />
                    GitHub Repository
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-white/15 px-4 py-2 text-xs font-medium text-[#8a8ca2]">
                    <Github className="h-4 w-4" />
                    GitHub Link Placeholder
                  </span>
                )}

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600 to-indigo-500 px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-95"
                  >
                    Live Demonstration
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-white/15 px-4 py-2 text-xs font-medium text-[#8a8ca2]">
                    Live Demo Placeholder
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-white/12 px-4 py-2 text-xs font-semibold text-[#c5c6d8] transition-colors hover:border-white/30 hover:text-white"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
