import React from 'react';
import { Link } from 'react-router-dom';
import type { PortfolioCategory } from '../types/portfolio';
import { buildProjectsFilterUrl } from '../utils/filterUtils';

interface CategoryBadgeProps {
  category: PortfolioCategory;
  interactive?: boolean;
  size?: 'xs' | 'sm';
  className?: string;
}

const DOT_COLOR: Record<PortfolioCategory, string> = {
  'Web & Software': 'var(--secondary)',
  'AI & Automation': 'var(--accent)',
  'Data & Finance': '#0F766E',
  'Brand & UI Design': '#B45309',
};

export const CategoryBadge: React.FC<CategoryBadgeProps> = ({
  category,
  interactive = false,
  size = 'xs',
  className = '',
}) => {
  const padding = size === 'sm' ? 'px-2.5 py-1 text-[11px]' : 'px-2 py-0.5 text-[10px]';
  const baseClass = `inline-flex items-center gap-1.5 font-mono-meta border whitespace-nowrap transition-colors ${padding} ${className}`;
  const style: React.CSSProperties = {
    borderColor: 'var(--border)',
    backgroundColor: 'var(--surface-2)',
    color: 'var(--text)',
  };

  const inner = (
    <>
      <span
        className="inline-block w-1.5 h-1.5 rounded-full shrink-0"
        style={{ backgroundColor: DOT_COLOR[category] }}
        aria-hidden="true"
      />
      <span>{category}</span>
    </>
  );

  if (interactive) {
    return (
      <Link
        to={buildProjectsFilterUrl({ category })}
        className={`${baseClass} hover:opacity-80`}
        style={style}
        title={`Filter projects by ${category}`}
      >
        {inner}
      </Link>
    );
  }

  return (
    <span className={baseClass} style={style}>
      {inner}
    </span>
  );
};
