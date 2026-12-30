import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { PALETTES } from '../data/portfolioData';
import type { PaletteId, PortfolioWorkItem, ThemeMode } from '../types/portfolio';
import { safeReadRawStorage, safeWriteStorage } from './useLocalStorage';
import {
  PreferencesContext,
  type PreferencesContextValue,
  type ToastState,
} from './usePreferences';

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
  const [activeCaseStudy, setActiveCaseStudy] = useState<PortfolioWorkItem | null>(null);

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
      if (e.key === '/' && !isEditing && !commandPaletteOpen && !activeCaseStudy) {
        e.preventDefault();
        setCommandPaletteOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [commandPaletteOpen, activeCaseStudy]);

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
      activeCaseStudy,
      openCaseStudy,
      closeCaseStudy,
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
      activeCaseStudy,
      openCaseStudy,
      closeCaseStudy,
    ]
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
};
