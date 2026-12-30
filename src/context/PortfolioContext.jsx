import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { apiUrl, resolveAssetUrl } from '../lib/api';
import {
  ABOUT,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolio';

function normalizeServerData(serverData) {
  if (!serverData || typeof serverData !== 'object') return serverData;
  const profile = serverData.profile || {};
  return {
    ...serverData,
    profile: {
      ...profile,
      heroVisual: resolveAssetUrl(profile.heroVisual),
      resumeUrl: resolveAssetUrl(profile.resumeUrl),
    },
  };
}

export const LEGACY_LOCALSTORAGE_KEY = 'vb_portfolio_data_v1';
const TOKEN_KEY = 'vb_admin_token_v1';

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

function getAuthHeaders() {
  const headers = {};
  try {
    const token = window.sessionStorage.getItem(TOKEN_KEY);
    if (token) headers.Authorization = `Bearer ${token}`;
  } catch {
    // Ignore storage errors
  }
  return headers;
}

const PortfolioContext = createContext(null);

export function PortfolioProvider({ children }) {
  const [data, setData] = useState(getDefaultPortfolioData);
  const [loading, setLoading] = useState(true);
  const [serverConnected, setServerConnected] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminUsername, setAdminUsername] = useState('');
  const [hasLegacyLocalData, setHasLegacyLocalData] = useState(() => {
    try {
      return Boolean(window.localStorage.getItem(LEGACY_LOCALSTORAGE_KEY));
    } catch {
      return false;
    }
  });

  // Load live portfolio data & check active server session on mount
  useEffect(() => {
    let active = true;

    async function bootstrap() {
      try {
        const [portfolioRes, authRes] = await Promise.all([
          fetch(apiUrl('/api/portfolio'), { credentials: 'include' }),
          fetch(apiUrl('/api/auth/me'), {
            credentials: 'include',
            headers: getAuthHeaders(),
          }),
        ]);

        if (!active) return;

        if (portfolioRes.ok) {
          const serverData = await portfolioRes.json();
          setData(normalizeServerData(serverData));
          setServerConnected(true);
        }

        if (authRes.ok) {
          const authJson = await authRes.json();
          setIsAuthenticated(Boolean(authJson?.ok));
          setAdminUsername(authJson?.user?.username || '');
        }
      } catch {
        if (active) setServerConnected(false);
      } finally {
        if (active) setLoading(false);
      }
    }

    bootstrap();
    return () => {
      active = false;
    };
  }, []);

  const refreshPortfolio = useCallback(async () => {
    try {
      const res = await fetch(apiUrl('/api/portfolio'), { credentials: 'include' });
      if (res.ok) {
        const serverData = await res.json();
        setData(normalizeServerData(serverData));
        setServerConnected(true);
      }
    } catch {
      setServerConnected(false);
    }
  }, []);

  const updateSection = useCallback(
    async (sectionKey, nextValueOrUpdater) => {
      const currentSection = data[sectionKey];
      const nextSection =
        typeof nextValueOrUpdater === 'function'
          ? nextValueOrUpdater(currentSection)
          : nextValueOrUpdater;

      try {
        const res = await fetch(apiUrl(`/api/portfolio/${encodeURIComponent(sectionKey)}`), {
          method: 'PUT',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
            ...getAuthHeaders(),
          },
          body: JSON.stringify({ value: nextSection }),
        });

        const payload = await res.json().catch(() => null);
        if (!res.ok) {
          if (res.status === 401) setIsAuthenticated(false);
          return {
            ok: false,
            error: payload?.error || `Failed to save (${res.status}).`,
          };
        }

        if (payload?.data) setData(normalizeServerData(payload.data));
        else setData((prev) => ({ ...prev, [sectionKey]: nextSection }));
        return { ok: true };
      } catch {
        return {
          ok: false,
          error: 'Could not reach the database server. Make sure it is running.',
        };
      }
    },
    [data]
  );

  const uploadResumeFile = useCallback(async (file) => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch(apiUrl('/api/upload/resume'), {
        method: 'POST',
        credentials: 'include',
        headers: getAuthHeaders(),
        body: formData,
      });
      const payload = await res.json().catch(() => null);
      if (!res.ok) {
        if (res.status === 401) setIsAuthenticated(false);
        return { ok: false, error: payload?.error || 'Resume upload failed.' };
      }
      if (payload?.data) setData(normalizeServerData(payload.data));
      return { ok: true, profile: payload?.profile };
    } catch {
      return { ok: false, error: 'Could not reach the database server.' };
    }
  }, []);

  const restoreDefaultResume = useCallback(async () => {
    try {
      const res = await fetch(apiUrl('/api/upload/resume'), {
        method: 'DELETE',
        credentials: 'include',
        headers: getAuthHeaders(),
      });
      const payload = await res.json().catch(() => null);
      if (!res.ok) {
        if (res.status === 401) setIsAuthenticated(false);
        return { ok: false, error: payload?.error || 'Failed to restore resume.' };
      }
      if (payload?.data) setData(normalizeServerData(payload.data));
      return { ok: true };
    } catch {
      return { ok: false, error: 'Could not reach the database server.' };
    }
  }, []);

  const uploadPhotoFile = useCallback(async (file) => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch(apiUrl('/api/upload/photo'), {
        method: 'POST',
        credentials: 'include',
        headers: getAuthHeaders(),
        body: formData,
      });
      const payload = await res.json().catch(() => null);
      if (!res.ok) {
        if (res.status === 401) setIsAuthenticated(false);
        return { ok: false, error: payload?.error || 'Photo upload failed.' };
      }
      if (payload?.data) setData(normalizeServerData(payload.data));
      return {
        ok: true,
        heroVisual: resolveAssetUrl(payload?.profile?.heroVisual || ''),
      };
    } catch {
      return { ok: false, error: 'Could not reach the database server.' };
    }
  }, []);

  const importLegacyLocalStorage = useCallback(async () => {
    try {
      const raw = window.localStorage.getItem(LEGACY_LOCALSTORAGE_KEY);
      if (!raw) return { ok: false, error: 'No browser data found.' };
      const parsed = JSON.parse(raw);
      const res = await fetch(apiUrl('/api/portfolio/import'), {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeaders(),
        },
        body: JSON.stringify({ data: parsed }),
      });
      const payload = await res.json().catch(() => null);
      if (!res.ok) {
        return { ok: false, error: payload?.error || 'Import failed.' };
      }
      if (payload?.data) setData(normalizeServerData(payload.data));
      window.localStorage.removeItem(LEGACY_LOCALSTORAGE_KEY);
      setHasLegacyLocalData(false);
      return { ok: true };
    } catch {
      return { ok: false, error: 'Failed to import saved browser data.' };
    }
  }, []);

  const dismissLegacyNotice = useCallback(() => {
    setHasLegacyLocalData(false);
  }, []);

  const resetAllData = useCallback(async () => {
    try {
      const res = await fetch(apiUrl('/api/portfolio/reset'), {
        method: 'POST',
        credentials: 'include',
        headers: getAuthHeaders(),
      });
      const payload = await res.json().catch(() => null);
      if (!res.ok) {
        if (res.status === 401) setIsAuthenticated(false);
        return { ok: false, error: payload?.error || 'Reset failed.' };
      }
      if (payload?.data) setData(normalizeServerData(payload.data));
      return { ok: true };
    } catch {
      return { ok: false, error: 'Could not reach the database server.' };
    }
  }, []);

  const login = useCallback(async (username, password) => {
    try {
      const res = await fetch(apiUrl('/api/auth/login'), {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const payload = await res.json().catch(() => null);
      if (!res.ok || !payload?.ok) {
        if (res.status === 404) {
          return {
            ok: false,
            error:
              'Backend database server is not deployed on this host (POST /api/auth/login returned 404). Host this repo on Render/Railway (npm start) to enable live login & saving.',
          };
        }
        return {
          ok: false,
          error: payload?.error || 'Invalid username or password.',
        };
      }
      if (payload.token) {
        try {
          window.sessionStorage.setItem(TOKEN_KEY, payload.token);
        } catch {
          // Ignore storage errors
        }
      }
      setIsAuthenticated(true);
      setAdminUsername(payload?.user?.username || username.trim());
      return { ok: true };
    } catch {
      return {
        ok: false,
        error: 'Database server is unreachable. Start it with "npm start".',
      };
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await fetch(apiUrl('/api/auth/logout'), {
        method: 'POST',
        credentials: 'include',
        headers: getAuthHeaders(),
      });
    } catch {
      // Ignore network errors on logout
    }
    try {
      window.sessionStorage.removeItem(TOKEN_KEY);
    } catch {
      // Ignore storage errors
    }
    setIsAuthenticated(false);
    setAdminUsername('');
  }, []);

  return (
    <PortfolioContext.Provider
      value={{
        data,
        loading,
        serverConnected,
        hasLegacyLocalData,
        importLegacyLocalStorage,
        dismissLegacyNotice,
        refreshPortfolio,
        updateSection,
        uploadResumeFile,
        restoreDefaultResume,
        uploadPhotoFile,
        resetAllData,
        isAuthenticated,
        adminUsername,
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
