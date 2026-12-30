import { createContext, useContext } from 'react';
import type { PaletteId, PortfolioWorkItem, ThemeMode } from '../types/portfolio';

export interface ToastState {
  id: number;
  message: string;
  tone: 'info' | 'success' | 'warning';
}

export interface PreferencesContextValue {
  palette: PaletteId;
  setPalette: (palette: PaletteId) => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  toast: ToastState | null;
  showToast: (message: string, tone?: ToastState['tone']) => void;
  clearToast: () => void;
  commandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;
  activeCaseStudy: PortfolioWorkItem | null;
  openCaseStudy: (item: PortfolioWorkItem) => void;
  closeCaseStudy: () => void;
}

export const PreferencesContext = createContext<PreferencesContextValue | null>(null);

export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext);
  if (!ctx) throw new Error('usePreferences must be used within PreferencesProvider');
  return ctx;
}
