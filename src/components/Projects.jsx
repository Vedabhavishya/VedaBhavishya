import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Eye, Github } from 'lucide-react';
import { PROJECT_FILTERS } from '../data/portfolio';
import { usePortfolio } from '../context/PortfolioContext';
import ProjectModal from './ProjectModal';
import SectionHeader from './SectionHeader';

export default function Projects() {
  const {
    data: { projects: PROJECTS },
  } = usePortfolio();
  const [activeFilter, setActiveFilter] = useState('All Projects');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    const visibleProjects = PROJECTS.filter((project) => !project.hidden);
    if (activeFilter === 'All Projects') return visibleProjects;
    return visibleProjects.filter((project) =>
      project.categories.includes(activeFilter)
    );
  }, [activeFilter, PROJECTS]);

  return (
    <section id="projects" className="relative py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Work"
          title="Things I've Built"
          subtitle="Projects that reflect my curiosity, technical skills and passion for building solutions."
        />

        {/* Animated Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-10 flex flex-wrap items-center justify-center gap-2 sm:mb-12"
        >
          {PROJECT_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`relative rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors sm:px-5 sm:py-2.5 sm:text-sm ${
                  isActive
                    ? 'text-white'
                    : 'border border-white/[0.08] bg-white/[0.02] text-[#a1a1b5] hover:border-violet-400/30 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeProjectFilter"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-violet-400/45 bg-gradient-to-r from-violet-600/80 to-indigo-500/80 shadow-[0_8px_24px_-8px_rgba(124,58,237,0.65)]"
                  />
                )}
                {filter}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => setSelectedProject(project)}
                className="glass-card glass-card-hover group flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl"
              >
                {/* Optional real screenshot — only shown when a custom image URL is set */}
                {project.image && (
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.07] bg-[#0b0c16]">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                )}

                {/* Card Body */}
                <div className="relative flex flex-1 flex-col p-6 sm:p-7">
                  {/* Subtle top hairline accent */}
                  <div
                    aria-hidden="true"
                    className="absolute top-0 right-0 left-0 h-[2px] bg-gradient-to-r from-violet-500/55 via-purple-300/20 to-blue-400/30 opacity-75 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  {/* Category pills + crisp index number */}
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {project.categories.map((cat) => (
                        <span
                          key={cat}
                          className="rounded-full border border-violet-400/25 bg-violet-500/10 px-2.5 py-0.5 text-xs font-medium text-violet-200"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                    <span className="font-display text-xs font-semibold tracking-widest text-[#6f7189]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="font-display text-[19px] font-semibold leading-snug tracking-tight text-white transition-colors group-hover:text-violet-100 sm:text-[20px]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[15px] leading-[1.68] text-[#b4b6ca] sm:text-[15.5px]">
                    {project.shortDescription}
                  </p>

                  {/* Tech Stack Tags */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-[13px] font-medium text-[#d4d5e3] sm:text-[13.5px]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Card Actions */}
                  <div
                    className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/[0.07] pt-5"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/18 px-4 py-2 text-[13px] font-semibold text-violet-100 ring-1 ring-violet-400/35 transition-all hover:bg-violet-500/28 hover:text-white"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View Details
                    </button>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-[13px] font-semibold text-[#d2d3e0] transition-colors hover:border-white/25 hover:text-white"
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                    ) : (
                      <span
                        title="Repository link placeholder — update githubUrl in src/data/portfolio.js"
                        className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-white/15 px-3.5 py-2 text-xs font-medium text-[#7f8198]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        Repo Pending
                      </span>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-[13px] font-semibold text-blue-200 transition-colors hover:bg-blue-500/20 hover:text-white"
                      >
                        Live Demo
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Detailed Project Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
