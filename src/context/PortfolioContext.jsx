import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  ABOUT,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolio';

export const PORTFOLIO_STORAGE_KEY = 'vb_portfolio_data_v1';
export const ADMIN_SESSION_KEY = 'vb_admin_auth_v1';

const AUTO_STAT_LABELS = new Set([
  'b.tech cgpa',
  'internships',
  'featured projects',
  'certifications',
]);

export function formatStatCount(count) {
  const num = Number(count) || 0;
  return num < 10 ? `0${num}` : String(num);
}

export function getAutoSnapshotStats(data) {
  const visibleProjectsCount = (data.projects || []).filter(
    (project) => !project.hidden
  ).length;
  const experiencesCount = (data.experiences || []).length;
  const certificationsCount = (data.certifications || []).length;

  return [
    {
      label: 'B.Tech CGPA',
      value: data.profile?.cgpa || '—',
      source: 'From Profile CGPA',
      isAuto: true,
    },
    {
      label: 'Internships',
      value: formatStatCount(experiencesCount),
      source: 'Total experiences added',
      isAuto: true,
    },
    {
      label: 'Featured Projects',
      value: formatStatCount(visibleProjectsCount),
      source: 'Unhidden projects only',
      isAuto: true,
    },
    {
      label: 'Certifications',
      value: formatStatCount(certificationsCount),
      source: 'Total certifications added',
      isAuto: true,
    },
  ];
}

export function isAutoStatLabel(label) {
  return AUTO_STAT_LABELS.has(String(label || '').trim().toLowerCase());
}

// Lightweight personal-use credentials (frontend-only; NOT production security).
export const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'Veda@2006',
};

export function getDefaultPortfolioData() {
  return {
    profile: {
      ...PROFILE,
      rotatingRoles: [...PROFILE.rotatingRoles],
      socials: { ...PROFILE.socials },
      resumeIsCustom: false,
      resumeUpdatedAt: '',
      resumeSize: 0,
    },
    about: {
      ...ABOUT,
      paragraphs: [...ABOUT.paragraphs],
      highlights: ABOUT.highlights.map((h) => ({ ...h })),
      snapshotStats: ABOUT.snapshotStats.map((s) => ({ ...s })),
    },
    skills: SKILL_CATEGORIES.map((cat) => ({
      ...cat,
      skills: [...cat.skills],
    })),
    experiences: EXPERIENCES.map((exp) => ({
      ...exp,
      responsibilities: [...(exp.responsibilities || [])],
      technologies: [...(exp.technologies || [])],
    })),
    projects: PROJECTS.map((proj) => ({
      ...proj,
      categories: [...(proj.categories || [])],
      technologies: [...(proj.technologies || [])],
      keyFeatures: [...(proj.keyFeatures || [])],
      contributions: [...(proj.contributions || [])],
      challenges: [...(proj.challenges || [])],
      screenshots: (proj.screenshots || []).map((s) => ({ ...s })),
    })),
    education: EDUCATION.map((edu) => ({ ...edu })),
    certifications: CERTIFICATIONS.map((cert) => ({ ...cert })),
  };
}

/**
 * Safely merges saved localStorage data with defaults so missing keys
 * or accidental partial shapes never erase default portfolio content.
 */
function mergeWithDefaults(saved) {
  const defaults = getDefaultPortfolioData();
  if (!saved || typeof saved !== 'object') return defaults;

  const savedProfile = saved.profile && typeof saved.profile === 'object' ? saved.profile : {};
  const savedAbout = saved.about && typeof saved.about === 'object' ? saved.about : {};

  return {
    profile: {
      ...defaults.profile,
      ...savedProfile,
      socials: {
        ...defaults.profile.socials,
        ...(savedProfile.socials && typeof savedProfile.socials === 'object'
          ? savedProfile.socials
          : {}),
      },
      rotatingRoles:
        Array.isArray(savedProfile.rotatingRoles) && savedProfile.rotatingRoles.length > 0
          ? savedProfile.rotatingRoles
          : defaults.profile.rotatingRoles,
      resumeUrl: savedProfile.resumeUrl || defaults.profile.resumeUrl,
      resumeFileName: savedProfile.resumeFileName || defaults.profile.resumeFileName,
    },
    about: {
      ...defaults.about,
      ...savedAbout,
      paragraphs:
        Array.isArray(savedAbout.paragraphs) && savedAbout.paragraphs.length > 0
          ? savedAbout.paragraphs
          : defaults.about.paragraphs,
      highlights:
        Array.isArray(savedAbout.highlights) && savedAbout.highlights.length > 0
          ? savedAbout.highlights
          : defaults.about.highlights,
      snapshotStats:
        Array.isArray(savedAbout.snapshotStats) && savedAbout.snapshotStats.length > 0
          ? savedAbout.snapshotStats
          : defaults.about.snapshotStats,
    },
    skills: Array.isArray(saved.skills) ? saved.skills : defaults.skills,
    experiences: Array.isArray(saved.experiences)
      ? saved.experiences
      : defaults.experiences,
    projects: Array.isArray(saved.projects) ? saved.projects : defaults.projects,
    education: Array.isArray(saved.education) ? saved.education : defaults.education,
    certifications: Array.isArray(saved.certifications)
      ? saved.certifications
      : defaults.certifications,
  };
}

function loadInitialPortfolio() {
  try {
    const raw = window.localStorage.getItem(PORTFOLIO_STORAGE_KEY);
    if (!raw) return getDefaultPortfolioData();
    return mergeWithDefaults(JSON.parse(raw));
  } catch {
    return getDefaultPortfolioData();
  }
}

function loadInitialAuth() {
  try {
    return window.sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
  } catch {
    return false;
  }
}

const PortfolioContext = createContext(null);

export function PortfolioProvider({ children }) {
  const [data, setData] = useState(loadInitialPortfolio);
  const [isAuthenticated, setIsAuthenticated] = useState(loadInitialAuth);

  // Sync changes across open browser tabs automatically
  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key === PORTFOLIO_STORAGE_KEY) {
        setData(loadInitialPortfolio());
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const persistData = useCallback((nextData) => {
    try {
      window.localStorage.setItem(PORTFOLIO_STORAGE_KEY, JSON.stringify(nextData));
      setData(nextData);
      return { ok: true };
    } catch (error) {
      const isQuota =
        error?.name === 'QuotaExceededError' ||
        error?.name === 'NS_ERROR_DOM_QUOTA_REACHED';
      return {
        ok: false,
        error: isQuota
          ? 'Browser localStorage limit reached. Try uploading a smaller PDF (under 2 MB) or removing large embedded files.'
          : 'Could not save changes to browser localStorage.',
      };
    }
  }, []);

  const updateSection = useCallback(
    (sectionKey, nextValueOrUpdater) => {
      const currentSection = data[sectionKey];
      const nextSection =
        typeof nextValueOrUpdater === 'function'
          ? nextValueOrUpdater(currentSection)
          : nextValueOrUpdater;
      const nextData = {
        ...data,
        [sectionKey]: nextSection,
      };
      return persistData(nextData);
    },
    [data, persistData]
  );

  const resetAllData = useCallback(() => {
    const defaults = getDefaultPortfolioData();
    try {
      window.localStorage.removeItem(PORTFOLIO_STORAGE_KEY);
      setData(defaults);
      return { ok: true };
    } catch {
      return { ok: false, error: 'Failed to reset saved data.' };
    }
  }, []);

  const login = useCallback((username, password) => {
    const matches =
      username.trim() === ADMIN_CREDENTIALS.username &&
      password === ADMIN_CREDENTIALS.password;
    if (matches) {
      try {
        window.sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
      } catch {
        // Ignore sessionStorage restrictions
      }
      setIsAuthenticated(true);
      return { ok: true };
    }
    return { ok: false, error: 'Invalid username or password.' };
  }, []);

  const logout = useCallback(() => {
    try {
      window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // Ignore sessionStorage restrictions
    }
    setIsAuthenticated(false);
  }, []);

  return (
    <PortfolioContext.Provider
      value={{
        data,
        updateSection,
        resetAllData,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used inside a PortfolioProvider');
  }
  return ctx;
}
