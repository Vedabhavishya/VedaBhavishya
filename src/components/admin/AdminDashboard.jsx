import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  Code2,
  Database,
  ExternalLink,
  FileText,
  FolderKanban,
  GraduationCap,
  LogOut,
  Mail,
  Menu,
  RotateCcw,
  Upload,
  User,
  X,
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import AmbientBackground from '../AmbientBackground';
import { ConfirmDialog, Toast } from './AdminUI';
import ProfileAboutAdmin from './sections/ProfileAboutAdmin';
import SkillsAdmin from './sections/SkillsAdmin';
import ExperienceAdmin from './sections/ExperienceAdmin';
import ProjectsAdmin from './sections/ProjectsAdmin';
import EducationAdmin from './sections/EducationAdmin';
import CertificationsAdmin from './sections/CertificationsAdmin';
import ResumeAdmin from './sections/ResumeAdmin';
import ContactAdmin from './sections/ContactAdmin';

const SIDEBAR_ITEMS = [
  { id: 'profile', label: 'Profile & About', icon: User },
  { id: 'skills', label: 'Skills', icon: Code2 },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'certifications', label: 'Certifications', icon: Award },
  { id: 'resume', label: 'Resume', icon: FileText },
  { id: 'contact', label: 'Contact & Social Links', icon: Mail },
];

export default function AdminDashboard() {
  const {
    data,
    logout,
    resetAllData,
    serverConnected,
    hasLegacyLocalData,
    importLegacyLocalStorage,
    dismissLegacyNotice,
  } = usePortfolio();
  const [activeTab, setActiveTab] = useState('profile');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [confirmState, setConfirmState] = useState(null);
  const [sectionKey, setSectionKey] = useState(0);

  const notify = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  const confirmDelete = useCallback((opts) => {
    setConfirmState(opts);
  }, []);

  const handleResetDefaults = () => {
    confirmDelete({
      title: 'Reset all portfolio data to defaults?',
      message:
        'This clears your saved localStorage changes (including any uploaded resume PDF) and restores the original portfolio content.',
      confirmLabel: 'Reset All',
      onConfirm: async () => {
        const res = await resetAllData();
        if (res.ok) {
          setSectionKey((k) => k + 1);
          notify('All portfolio content restored to defaults in SQLite.');
        } else {
          notify(res.error, 'error');
        }
      },
    });
  };

  const activeItem = SIDEBAR_ITEMS.find((item) => item.id === activeTab);

  const renderSection = () => {
    const props = { notify, confirmDelete };
    switch (activeTab) {
      case 'profile':
        return <ProfileAboutAdmin key={`profile-${sectionKey}`} {...props} />;
      case 'skills':
        return <SkillsAdmin key={`skills-${sectionKey}`} {...props} />;
      case 'experience':
        return <ExperienceAdmin key={`exp-${sectionKey}`} {...props} />;
      case 'projects':
        return <ProjectsAdmin key={`proj-${sectionKey}`} {...props} />;
      case 'education':
        return <EducationAdmin key={`edu-${sectionKey}`} {...props} />;
      case 'certifications':
        return <CertificationsAdmin key={`cert-${sectionKey}`} {...props} />;
      case 'resume':
        return <ResumeAdmin key={`resume-${sectionKey}`} {...props} />;
      case 'contact':
        return <ContactAdmin key={`contact-${sectionKey}`} {...props} />;
      default:
        return <ProfileAboutAdmin key={`profile-${sectionKey}`} {...props} />;
    }
  };

  const sidebarContent = (
    <div className="flex h-full flex-col">
      {/* Brand */}
      <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-5">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/30 bg-gradient-to-br from-violet-500/20 to-blue-500/15 font-display text-sm font-bold tracking-wider text-white">
            {data.profile.initials || 'VB'}
          </span>
          <div>
            <p className="font-display text-sm font-semibold text-white">
              Admin Panel
            </p>
            <p className="text-[11px] text-[#8d8fa6]">Portfolio Manager</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Close sidebar"
          className="rounded-lg p-1.5 text-[#8e90a8] hover:text-white lg:hidden"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation items */}
      <nav aria-label="Admin sections" className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {SIDEBAR_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveTab(item.id);
                setMobileMenuOpen(false);
              }}
              className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-all ${
                isActive
                  ? 'border border-violet-400/30 bg-violet-500/15 text-white'
                  : 'border border-transparent text-[#a1a3ba] hover:bg-white/[0.04] hover:text-white'
              }`}
            >
              <Icon
                className={`h-4 w-4 shrink-0 ${
                  isActive ? 'text-violet-300' : 'text-[#7f8198]'
                }`}
              />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Sidebar Footer: Security note + actions */}
      <div className="space-y-3 border-t border-white/[0.08] p-4">
        <div className="flex items-start gap-2 rounded-xl border border-emerald-400/20 bg-emerald-500/[0.06] p-3 text-[11px] leading-relaxed text-emerald-200/90">
          <Database className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-300" />
          <p>
            {serverConnected
              ? 'Connected to SQLite database server. All edits go live for every visitor.'
              : 'Database server offline. Start with "npm start".'}
          </p>
        </div>

        <button
          type="button"
          onClick={logout}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] px-4 py-2.5 text-xs font-semibold text-[#d5d6e4] transition-colors hover:border-rose-400/40 hover:bg-rose-500/12 hover:text-rose-100"
        >
          <LogOut className="h-3.5 w-3.5" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="relative flex min-h-screen text-[#f3f3f7]">
      <AmbientBackground />

      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-68 shrink-0 border-r border-white/[0.08] bg-[#0a0b13]/90 backdrop-blur-xl lg:block">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 h-full w-72 border-r border-white/[0.1] bg-[#0a0b13]"
            >
              {sidebarContent}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex h-[70px] items-center justify-between gap-3 border-b border-white/[0.08] bg-[#08080d]/85 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open admin menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <h1 className="truncate font-display text-lg font-semibold text-white">
                {activeItem?.label}
              </h1>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              to="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-500/12 px-3.5 py-2 text-xs font-semibold text-violet-100 transition-colors hover:bg-violet-500/22 hover:text-white"
            >
              <span className="hidden sm:inline">View Portfolio</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={handleResetDefaults}
              title="Reset saved changes back to original default portfolio data"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-2 text-xs font-semibold text-[#c5c6d8] transition-colors hover:border-amber-400/40 hover:bg-amber-500/10 hover:text-amber-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Reset Defaults</span>
            </button>

            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-2 text-xs font-semibold text-[#d5d6e4] transition-colors hover:border-rose-400/40 hover:bg-rose-500/12 hover:text-rose-100 lg:hidden"
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>
        </header>

        {/* Active Section Editor */}
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          {hasLegacyLocalData && (
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-violet-400/35 bg-violet-500/10 px-4 py-3 text-xs text-violet-100">
              <div className="flex items-center gap-2.5">
                <Upload className="h-4 w-4 shrink-0 text-violet-300" />
                <p>
                  Found earlier edits saved in this browser&apos;s{' '}
                  <code>localStorage</code>. Import them into your SQLite
                  database?
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={async () => {
                    const res = await importLegacyLocalStorage();
                    if (res.ok) {
                      setSectionKey((k) => k + 1);
                      notify('Browser edits imported into SQLite database!');
                    } else {
                      notify(res.error, 'error');
                    }
                  }}
                  className="rounded-full bg-gradient-to-r from-violet-600 to-indigo-500 px-3.5 py-1.5 text-xs font-semibold text-white"
                >
                  Import to Database
                </button>
                <button
                  type="button"
                  onClick={dismissLegacyNotice}
                  className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-[#c8c9d8] hover:text-white"
                >
                  Dismiss
                </button>
              </div>
            </div>
          )}

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
          >
            {renderSection()}
          </motion.div>
        </main>
      </div>

      {/* Confirmation Dialog & Toast */}
      <ConfirmDialog
        dialog={confirmState}
        onCancel={() => setConfirmState(null)}
        onConfirm={() => {
          confirmState?.onConfirm?.();
          setConfirmState(null);
        }}
      />
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
