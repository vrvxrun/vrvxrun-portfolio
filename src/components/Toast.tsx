import React from 'react';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { usePreferences } from '../hooks/usePreferences';

export const Toast: React.FC = () => {
  const { toast, clearToast } = usePreferences();

  if (!toast) return null;

  const Icon =
    toast.tone === 'success'
      ? CheckCircle2
      : toast.tone === 'warning'
      ? AlertCircle
      : Info;

  return (
    <div
      className="no-print fixed bottom-5 right-5 z-[90] max-w-sm animate-modal"
      role="status"
      aria-live="polite"
    >
      <div
        className="flex items-center gap-3 px-4 py-3 border shadow-lg"
        style={{
          backgroundColor: 'var(--text)',
          color: 'var(--bg)',
          borderColor: 'var(--border-strong)',
        }}
      >
        <Icon className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
        <p className="text-sm font-medium leading-snug">{toast.message}</p>
        <button
          type="button"
          onClick={clearToast}
          aria-label="Dismiss notification"
          className="ml-1 opacity-70 hover:opacity-100 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
