import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { EXPERIENCE_DATA, PALETTES, PROFILE_DATA } from '../data/portfolioData';
import type {
  EditableProfileOverrides,
  PaletteId,
  PortfolioWorkItem,
  ThemeMode,
} from '../types/portfolio';
import { safeReadRawStorage, safeReadStorage, safeWriteStorage } from './useLocalStorage';
import {
  PreferencesContext,
  type PreferencesContextValue,
  type ToastState,
} from './usePreferences';

const DEFAULT_OVERRIDES: EditableProfileOverrides = {
  monogram: PROFILE_DATA.monogram,
  headline: PROFILE_DATA.headline,
  intro: PROFILE_DATA.intro,
  email: PROFILE_DATA.socialLinks.email,
  phone: '',
  linkedinUrl: PROFILE_DATA.socialLinks.linkedin,
  githubUrl: PROFILE_DATA.socialLinks.github,
  instagramUrl: PROFILE_DATA.socialLinks.instagram,
  experienceRole: EXPERIENCE_DATA[0].role,
  experienceOrg: EXPERIENCE_DATA[0].organisation,
  experienceLocation: EXPERIENCE_DATA[0].location,
  experienceStart: EXPERIENCE_DATA[0].startDate,
};

const VALID_PALETTES: PaletteId[] = ['pine', 'cobalt', 'amber'];

function getInitialPalette(): PaletteId {
  if (typeof window === 'undefined') return 'pine';
  const stored = safeReadRawStorage('vv_palette', 'pine') as PaletteId;
  return VALID_PALETTES.includes(stored) ? stored : 'pine';
}

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  const stored = safeReadRawStorage('vv_theme', '');
  if (stored === 'light' || stored === 'dark') return stored;
  try {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export const PreferencesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [palette, setPaletteState] = useState<PaletteId>(getInitialPalette);
  const [theme, setThemeState] = useState<ThemeMode>(getInitialTheme);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [activeCaseStudy, setActiveCaseStudy] = useState<PortfolioWorkItem | null>(null);
  const [overrides, setOverrides] = useState<EditableProfileOverrides>(() => {
    const saved = safeReadStorage<Partial<EditableProfileOverrides>>('vv_profile_overrides', {});
    return { ...DEFAULT_OVERRIDES, ...saved };
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-palette', palette);
    safeWriteStorage('vv_palette', palette);
  }, [palette]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    safeWriteStorage('vv_theme', theme);
  }, [theme]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((message: string, tone: ToastState['tone'] = 'info') => {
    setToast({ id: Date.now(), message, tone });
  }, []);

  const clearToast = useCallback(() => setToast(null), []);

  const setPalette = useCallback(
    (next: PaletteId) => {
      setPaletteState(next);
      const label = PALETTES.find((p) => p.id === next)?.name ?? next;
      showToast(`Palette switched to ${label}`, 'success');
    },
    [showToast]
  );

  const setTheme = useCallback(
    (next: ThemeMode) => {
      setThemeState(next);
      showToast(`Theme set to ${next === 'dark' ? 'Dark' : 'Light'} mode`, 'info');
    },
    [showToast]
  );

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      showToast(`Switched to ${next === 'dark' ? 'Dark' : 'Light'} mode`, 'info');
      return next;
    });
  }, [showToast]);

  const openCaseStudy = useCallback((item: PortfolioWorkItem) => {
    setActiveCaseStudy(item);
  }, []);

  const closeCaseStudy = useCallback(() => {
    setActiveCaseStudy(null);
  }, []);

  const updateOverrides = useCallback((partial: Partial<EditableProfileOverrides>) => {
    setOverrides((prev) => {
      const next = { ...prev, ...partial };
      safeWriteStorage('vv_profile_overrides', next);
      return next;
    });
  }, []);

  const resetOverrides = useCallback(() => {
    setOverrides(DEFAULT_OVERRIDES);
    safeWriteStorage('vv_profile_overrides', DEFAULT_OVERRIDES);
    showToast('Studio profile reset to portfolioData.ts defaults', 'info');
  }, [showToast]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditing =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((open) => !open);
        return;
      }
      if (e.key === '/' && !isEditing && !commandPaletteOpen && !activeCaseStudy && !adminOpen) {
        e.preventDefault();
        setCommandPaletteOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [commandPaletteOpen, activeCaseStudy, adminOpen]);

  const effectiveProfile = useMemo(
    () => ({
      monogram: overrides.monogram.trim() || PROFILE_DATA.monogram,
      headline: overrides.headline.trim() || PROFILE_DATA.headline,
      intro: overrides.intro.trim() || PROFILE_DATA.intro,
      email: overrides.email.trim(),
      phone: overrides.phone.trim(),
      linkedinUrl: overrides.linkedinUrl.trim(),
      githubUrl: overrides.githubUrl.trim(),
      instagramUrl: overrides.instagramUrl.trim(),
    }),
    [overrides]
  );

  const effectivePrimaryExperience = useMemo(
    () => ({
      role: overrides.experienceRole.trim() || EXPERIENCE_DATA[0].role,
      organisation: overrides.experienceOrg.trim() || EXPERIENCE_DATA[0].organisation,
      location: overrides.experienceLocation.trim() || EXPERIENCE_DATA[0].location,
      startDate: overrides.experienceStart.trim() || EXPERIENCE_DATA[0].startDate,
    }),
    [overrides]
  );

  const value = useMemo<PreferencesContextValue>(
    () => ({
      palette,
      setPalette,
      theme,
      setTheme,
      toggleTheme,
      toast,
      showToast,
      clearToast,
      commandPaletteOpen,
      setCommandPaletteOpen,
      adminOpen,
      setAdminOpen,
      activeCaseStudy,
      openCaseStudy,
      closeCaseStudy,
      overrides,
      updateOverrides,
      resetOverrides,
      effectiveProfile,
      effectivePrimaryExperience,
    }),
    [
      palette,
      setPalette,
      theme,
      setTheme,
      toggleTheme,
      toast,
      showToast,
      clearToast,
      commandPaletteOpen,
      adminOpen,
      activeCaseStudy,
      openCaseStudy,
      closeCaseStudy,
      overrides,
      updateOverrides,
      resetOverrides,
      effectiveProfile,
      effectivePrimaryExperience,
    ]
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
};
