import React from 'react';
import { FilterX } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionLabel,
  onAction,
}) => {
  return (
    <div
      className="surface-panel p-10 sm:p-14 text-center flex flex-col items-center justify-center"
      role="status"
    >
      <div
        className="w-11 h-11 flex items-center justify-center border mb-4"
        style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--surface)' }}
      >
        <FilterX className="w-5 h-5" style={{ color: 'var(--accent)' }} />
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-sm max-w-md mb-6" style={{ color: 'var(--muted)' }}>
        {description}
      </p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="px-4 py-2 text-xs font-mono-meta cursor-pointer transition-opacity hover:opacity-90"
          style={{
            backgroundColor: 'var(--text)',
            color: 'var(--bg)',
          }}
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};
