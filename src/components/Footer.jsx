import { Github, Linkedin, Mail } from 'lucide-react';
import { NAV_LINKS } from '../data/portfolio';
import { usePortfolio } from '../context/PortfolioContext';

export default function Footer() {
  const {
    data: { profile: PROFILE },
  } = usePortfolio();

  return (
    <footer className="relative mt-4 border-t border-white/[0.08] bg-[#06060b]/90">
      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-8 lg:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/30 bg-gradient-to-br from-violet-500/20 to-blue-500/15 font-display text-sm font-bold tracking-wider text-white">
                {PROFILE.initials}
              </span>
              <div>
                <p className="font-display text-[17px] font-semibold text-white">
                  {PROFILE.fullName}
                </p>
                <p className="text-[13.5px] text-[#a0a2b8]">{PROFILE.tagline}</p>
              </div>
            </div>
          </div>

          {/* Nav links in two crisp vertical columns */}
          <nav
            aria-label="Footer navigation"
            className="grid grid-flow-col grid-rows-4 gap-x-12 gap-y-2.5 text-[14.5px] text-[#b0b2c6]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById(link.id)
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="transition-colors hover:text-violet-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Socials + Back to Top */}
          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[#a1a1b5] transition-colors hover:border-violet-400/45 hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[#a1a1b5] transition-colors hover:border-violet-400/45 hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.socials.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[#a1a1b5] transition-colors hover:border-violet-400/45 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-6 border-t border-white/[0.06] pt-4 text-center text-[13px] text-[#8f91a8]">
          © 2026 Veda Bhavishya Gudivaka. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
