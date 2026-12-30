import React from 'react';

interface SectionHeadingProps {
  number: string;
  eyebrow: string;
  title: string;
  description?: string;
  rightSlot?: React.ReactNode;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  number,
  eyebrow,
  title,
  description,
  rightSlot,
  className = '',
}) => {
  return (
    <div
      className={`flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b hairline-border ${className}`}
    >
      <div className="max-w-2xl">
        <div className="flex items-center gap-3 mb-3">
          <span
            className="font-mono-meta text-xs px-2 py-0.5 border"
            style={{
              borderColor: 'var(--accent)',
              color: 'var(--accent-text)',
            }}
          >
            {number}
          </span>
          <span className="font-mono-meta text-xs" style={{ color: 'var(--muted)' }}>
            {eyebrow}
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.05] tracking-tight">
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-base sm:text-lg leading-relaxed max-w-xl" style={{ color: 'var(--muted)' }}>
            {description}
          </p>
        )}
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
};
