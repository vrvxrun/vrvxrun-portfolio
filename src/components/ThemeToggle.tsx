import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { usePreferences } from '../hooks/usePreferences';

interface ThemeToggleProps {
  compact?: boolean;
  showLabel?: boolean;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  compact = false,
  showLabel = false,
}) => {
  const { theme, toggleTheme } = usePreferences();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className={`inline-flex items-center justify-center gap-2 border cursor-pointer transition-colors hover:opacity-90 ${
        compact ? 'w-8 h-8' : 'px-2.5 h-8'
      }`}
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--surface)',
        color: 'var(--text)',
      }}
    >
      {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
      {showLabel && (
        <span className="font-mono-meta text-[10px]">
          {isDark ? 'Light' : 'Dark'}
        </span>
      )}
    </button>
  );
};
