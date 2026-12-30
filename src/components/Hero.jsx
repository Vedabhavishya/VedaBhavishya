import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function Hero() {
  const {
    data: { profile: PROFILE },
  } = usePortfolio();
  const [roleIndex, setRoleIndex] = useState(0);
  const roles =
    PROFILE.rotatingRoles?.length > 0
      ? PROFILE.rotatingRoles
      : ['Developer'];
  const currentRole = roles[roleIndex % roles.length];

  useEffect(() => {
    if (roles.length <= 1) return;
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [roles.length]);

  const handleExplore = (e) => {
    e.preventDefault();
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const socialItems = [
    {
      label: 'GitHub',
      href: PROFILE.socials.github,
      icon: Github,
      external: true,
      title: PROFILE.socials.githubIsPlaceholder
        ? 'GitHub (placeholder — update URL in src/data/portfolio.js)'
        : 'GitHub profile',
    },
    {
      label: 'LinkedIn',
      href: PROFILE.socials.linkedin,
      icon: Linkedin,
      external: true,
      title: PROFILE.socials.linkedinIsPlaceholder
        ? 'LinkedIn (placeholder — update URL in src/data/portfolio.js)'
        : 'LinkedIn profile',
    },
    {
      label: 'Email',
      href: `mailto:${PROFILE.socials.email}`,
      icon: Mail,
      external: false,
      title: PROFILE.socials.emailIsPlaceholder
        ? 'Email (placeholder — update address in src/data/portfolio.js)'
        : `Email ${PROFILE.socials.email}`,
    },
  ];

  return (
    <section
      id="home"
      className="relative flex items-center pt-24 pb-10 sm:pt-28 sm:pb-12 lg:pt-28 lg:pb-14"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Intro, Name, Tagline, Rotating Role, CTAs */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5"
            >
              <Sparkles className="h-3.5 w-3.5 text-violet-300" />
              <span className="font-sans text-[11.5px] font-medium tracking-[0.2em] text-violet-200 uppercase">
                {PROFILE.greeting}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.6rem] lg:leading-[1.08]"
            >
              {PROFILE.fullName.split(' ').slice(0, 2).join(' ')}{' '}
              <span className="text-gradient-accent">
                {PROFILE.fullName.split(' ').slice(2).join(' ')}
              </span>
            </motion.h1>

            {/* Professional Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 font-display text-lg font-medium tracking-tight text-violet-100/90 sm:text-xl"
            >
              {PROFILE.tagline}
            </motion.p>

            {/* Animated rotating professional role */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 flex flex-wrap items-center gap-2 text-sm text-[#a1a1b5] sm:text-base"
            >
              <span className="text-[#85869d]">Exploring roles as a</span>
              <span className="relative inline-flex h-8 min-w-[215px] items-center overflow-hidden rounded-lg border border-violet-400/25 bg-violet-500/10 px-3">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentRole}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="font-display text-sm font-medium whitespace-nowrap text-violet-200 sm:text-[15px]"
                  >
                    {currentRole}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.div>

            {/* Supporting description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-2xl text-[16.5px] leading-[1.78] text-[#bec0d4] sm:text-[17.5px]"
            >
              {PROFILE.heroDescription}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                onClick={handleExplore}
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 via-violet-500 to-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(124,58,237,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-10px_rgba(139,92,246,0.8)]"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-[#ececf2] transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/45 hover:bg-violet-500/10 hover:text-white"
              >
                <Download className="h-4 w-4 text-violet-300" />
                Download Resume
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.48 }}
              className="mt-9 flex items-center gap-3"
            >
              <span className="mr-1 text-xs font-medium tracking-[0.14em] text-[#6e6f85] uppercase">
                Connect
              </span>
              <span className="h-px w-6 bg-white/12" />
              {socialItems.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    aria-label={item.label}
                    title={item.title}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[#a1a1b5] transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/45 hover:bg-violet-500/12 hover:text-white"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                );
              })}
            </motion.div>
          </div>

          {/* Right column: Compact understated profile card (keeps focus on work & identity) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[340px] lg:col-span-5 lg:max-w-[360px]"
          >
            <div className="glass-card relative overflow-hidden rounded-3xl p-6 text-center sm:p-7">
              {/* Subtle restrained top hairline */}
              <div
                aria-hidden="true"
                className="absolute top-0 right-0 left-0 h-[1.5px] bg-gradient-to-r from-transparent via-violet-400/50 to-transparent"
              />

              {/* Compact circular avatar — understated, cleanly framed */}
              <div className="mx-auto flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-[#0d0e19] p-1 sm:h-36 sm:w-36">
                {PROFILE.heroVisual ? (
                  <img
                    src={PROFILE.heroVisual}
                    alt={`${PROFILE.fullName} profile`}
                    className="h-full w-full rounded-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-violet-500/20 via-[#131426] to-blue-500/15">
                    <span className="font-display text-3xl font-bold tracking-wider text-gradient-accent">
                      {PROFILE.initials}
                    </span>
                  </div>
                )}
              </div>

              {/* Clean identity summary */}
              <div className="mt-5">
                <h2 className="font-display text-[19px] font-semibold tracking-tight text-white">
                  {PROFILE.fullName}
                </h2>
                <p className="mt-1 text-[13.5px] leading-relaxed text-[#b2b4c8]">
                  {PROFILE.degree}
                </p>
                <p className="mt-0.5 text-[12.5px] text-[#9294aa]">
                  {PROFILE.college}
                </p>
              </div>

              {/* Understated focus chips */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-1.5">
                {['Full Stack', 'AI & ML', 'Data Analytics', 'Java'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-xs font-medium text-[#d0d1df]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Compact footer highlight */}
              <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4 text-[13px]">
                <span className="inline-flex items-center gap-1.5 text-[#a1a1b5]">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Open to Opportunities
                </span>
                <span className="font-display font-semibold text-violet-200">
                  CGPA {PROFILE.cgpa}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
