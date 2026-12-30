import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS } from '../data/portfolio';
import { usePortfolio } from '../context/PortfolioContext';
import { useTheme } from '../context/ThemeContext';
import { useActiveSection } from '../hooks/useActiveSection';
import { useScrolled } from '../hooks/useScrolled';

const SECTION_IDS = NAV_LINKS.map((item) => item.id);

export default function Navbar() {
  const {
    data: { profile: PROFILE },
  } = usePortfolio();
  const { theme, toggleTheme } = useTheme();
  const scrolled = useScrolled(24);
  const activeId = useActiveSection(SECTION_IDS);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile menu on Escape
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-white/[0.08] bg-[#08080d]/82 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Personal monogram logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          aria-label="Veda Bhavishya Gudivaka — Back to top"
          className="group flex items-center gap-2.5 focus-visible:outline-none"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/30 bg-gradient-to-br from-violet-500/20 via-[#121321] to-blue-500/15 font-display text-sm font-bold tracking-wider text-white transition-all duration-300 group-hover:border-violet-300/60 group-hover:shadow-[0_0_24px_-6px_rgba(139,92,246,0.65)]">
            {PROFILE.initials}
          </span>
          <span className="hidden font-display text-sm font-medium tracking-tight text-white/90 sm:inline-block xl:hidden">
            Veda Bhavishya
          </span>
        </a>

        {/* Desktop navigation links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className={`group relative rounded-lg px-3 py-2 text-[14.5px] font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-[#b0b2c6] hover:text-white'
                }`}
              >
                {link.label}
                {/* Animated active pill indicator */}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute right-3 bottom-0.5 left-3 h-[2px] rounded-full bg-gradient-to-r from-violet-400 to-blue-400"
                  />
                )}
                {/* Subtle hover underline for inactive links */}
                {!isActive && (
                  <span className="absolute right-3 bottom-0.5 left-3 h-[1.5px] origin-left scale-x-0 rounded-full bg-white/35 transition-transform duration-200 group-hover:scale-x-100" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop Resume CTA + Theme Toggle */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFileName}
            className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/12 px-4 py-2 text-xs font-semibold tracking-wide text-violet-100 transition-all duration-200 hover:border-violet-300/60 hover:bg-violet-500/22 hover:text-white"
          >
            <Download className="h-3.5 w-3.5" />
            Download Resume
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="theme-toggle-btn inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-[#d5d6e6] transition-all duration-200 hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
        </div>

        {/* Mobile theme toggle + menu toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="theme-toggle-btn inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition-colors hover:border-violet-400/40 hover:bg-white/[0.08]"
          >
            {theme === 'dark' ? (
              <Sun className="h-[18px] w-[18px]" />
            ) : (
              <Moon className="h-[18px] w-[18px]" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition-colors hover:border-violet-400/40 hover:bg-white/[0.08]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/[0.06] bg-[#0a0b12]/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-5 sm:px-6">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeId === link.id;
                return (
                  <motion.a
                    key={link.id}
                    href={`#${link.id}`}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.03 }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.id);
                    }}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'border border-violet-400/25 bg-violet-500/12 text-white'
                        : 'text-[#a1a1b5] hover:bg-white/[0.04] hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                    )}
                  </motion.a>
                );
              })}

              <div className="mt-3 border-t border-white/[0.07] pt-4">
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-500 px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-95"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
