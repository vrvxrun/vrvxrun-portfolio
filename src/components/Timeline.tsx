import React from 'react';

export interface TimelineEntry {
  id: string;
  marker: string;
  status?: string;
  title: string;
  subtitle: string;
  meta: string;
  body: React.ReactNode;
}

interface TimelineProps {
  entries: TimelineEntry[];
}

export const Timeline: React.FC<TimelineProps> = ({ entries }) => {
  return (
    <div className="relative pl-6 sm:pl-8 space-y-10">
      {/* Vertical architectural line */}
      <span
        className="absolute left-[7px] top-2 bottom-2 w-px"
        style={{ backgroundColor: 'var(--border-strong)' }}
        aria-hidden="true"
      />

      {entries.map((entry) => (
        <div key={entry.id} className="relative print-break-inside-avoid">
          {/* Square architectural node */}
          <span
            className="absolute -left-6 sm:-left-8 top-1.5 w-[15px] h-[15px] border-2 flex items-center justify-center"
            style={{
              backgroundColor: 'var(--bg)',
              borderColor: entry.status === 'Active' || entry.status === 'Current'
                ? 'var(--accent)'
                : 'var(--secondary)',
            }}
            aria-hidden="true"
          >
            <span
              className="w-1.5 h-1.5"
              style={{
                backgroundColor:
                  entry.status === 'Active' || entry.status === 'Current'
                    ? 'var(--accent)'
                    : 'var(--secondary)',
              }}
            />
          </span>

          <div className="flex flex-wrap items-center gap-2.5 mb-2">
            <span className="font-mono-meta text-[10px]" style={{ color: 'var(--muted)' }}>
              {entry.marker}
            </span>
            {entry.status && (
              <span
                className="font-mono-meta text-[9px] px-2 py-0.5 border"
                style={{
                  borderColor:
                    entry.status === 'Active' || entry.status === 'Current'
                      ? 'var(--accent)'
                      : 'var(--border-strong)',
                  color:
                    entry.status === 'Active' || entry.status === 'Current'
                      ? 'var(--accent)'
                      : 'var(--muted)',
                }}
              >
                {entry.status}
              </span>
            )}
            <span className="font-mono-meta text-[10px]" style={{ color: 'var(--muted)' }}>
              · {entry.meta}
            </span>
          </div>

          <h3 className="font-display text-2xl sm:text-3xl font-semibold leading-tight">
            {entry.title}
          </h3>
          <p className="text-sm sm:text-base font-medium mt-1 mb-4" style={{ color: 'var(--secondary)' }}>
            {entry.subtitle}
          </p>

          <div>{entry.body}</div>
        </div>
      ))}
    </div>
  );
};
