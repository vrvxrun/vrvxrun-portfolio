import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, CheckCircle2, Clock } from 'lucide-react';
import type { CertificationItem } from '../types/portfolio';
import { buildProjectsFilterUrl, getWorksForCertification } from '../utils/filterUtils';
import { CategoryBadge } from './CategoryBadge';

interface CertificationCardProps {
  certification: CertificationItem;
}

export const CertificationCard: React.FC<CertificationCardProps> = ({ certification }) => {
  const linkedWorks = getWorksForCertification(certification.id);
  const completed = certification.status === 'Completed';

  return (
    <article className="surface-card hover-lift p-5 sm:p-6 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Award
              className="w-4 h-4 shrink-0"
              style={{ color: completed ? 'var(--secondary)' : 'var(--accent)' }}
            />
            <span className="font-mono-meta text-[10px]" style={{ color: 'var(--muted)' }}>
              {certification.issuer} · {certification.year}
            </span>
          </div>
          <span
            className="inline-flex items-center gap-1 font-mono-meta text-[9px] px-2 py-0.5 border shrink-0"
            style={{
              borderColor: completed ? 'var(--secondary)' : 'var(--accent)',
              color: completed ? 'var(--secondary)' : 'var(--accent)',
            }}
          >
            {completed ? (
              <CheckCircle2 className="w-2.5 h-2.5" />
            ) : (
              <Clock className="w-2.5 h-2.5" />
            )}
            {certification.status}
          </span>
        </div>

        {certification.imagePath && (
          <div className="mb-4 overflow-hidden border hairline-border aspect-[16/10]" style={{ backgroundColor: 'var(--surface-2)' }}>
            <img
              src={certification.imagePath}
              alt={`${certification.title} certificate from ${certification.issuer}`}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        )}

        <h3 className="font-display text-lg font-semibold leading-snug mb-2">
          {certification.title}
        </h3>

        <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--muted)' }}>
          {certification.summary}
        </p>

        <div className="flex flex-wrap items-center gap-2 mb-5">
          <CategoryBadge category={certification.category} size="xs" />
          <span
            className="font-mono text-[10px] px-2 py-0.5 border hairline-border"
            style={{ color: 'var(--muted)' }}
          >
            ID: {certification.credentialCode ?? certification.id}
          </span>
        </div>
      </div>

      <div className="pt-4 border-t hairline-border flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono-meta text-[10px]" style={{ color: 'var(--muted)' }}>
          {linkedWorks.length} linked {linkedWorks.length === 1 ? 'project' : 'projects'}
        </span>
        <div className="flex items-center gap-3">
          {certification.verificationUrl && (
            <a
              href={certification.verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--accent)]"
              style={{ color: 'var(--text)' }}
            >
              Verify
            </a>
          )}
          <Link
            to={buildProjectsFilterUrl({ cert: certification.id })}
            className="inline-flex items-center gap-1.5 text-xs font-medium underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--accent)]"
            style={{ color: 'var(--accent-text)' }}
          >
            See Projects
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
};
